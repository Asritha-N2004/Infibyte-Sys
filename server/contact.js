import { email } from '../src/content.js'

const maxBytes = 16 * 1024
const unavailable = 'Message delivery is temporarily unavailable. Please use one of the email links on this page.'
const fields = {
  name: [2, 100], email: [3, 254], subject: [3, 120], message: [10, 3000],
}

function respond(res, status, message, accepted = false) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify({ message, accepted }))
}

async function readSubmission(req) {
  let size = 0
  const chunks = []
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length
    if (size > maxBytes) return null
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  return req.headers['content-type']?.startsWith('application/json')
    ? JSON.parse(raw)
    : Object.fromEntries(new URLSearchParams(raw))
}

function validatedFields(body) {
  if (!body || typeof body !== 'object' || body.website) return null
  const result = {}
  for (const [key, [min, max]] of Object.entries(fields)) {
    const value = typeof body[key] === 'string' ? body[key].trim() : ''
    if (value.length < min || value.length > max || (key !== 'message' && /[\x00-\x1f\x7f]/.test(value))) return null
    result[key] = value
  }
  const emailLike = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/
  return emailLike.test(result.email) ? result : null
}

export async function contact(req, res, env = process.env, send = fetch) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return respond(res, 405, 'Use the contact form to send a message.')
  }
  const origin = req.headers.origin
  if (origin && ![req.headers.host, env.CONTACT_SITE_HOST].filter(Boolean).some(host =>
    origin === 'https://' + host || (!env.VERCEL && origin === 'http://' + host))) {
    return respond(res, 403, 'Please submit the form from the Infibyte website.')
  }
  if (!/^(application\/json|application\/x-www-form-urlencoded)(;|$)/i.test(req.headers['content-type'] ?? '')) {
    return respond(res, 415, 'Use the contact form to send a message.')
  }
  if (Number(req.headers['content-length']) > maxBytes) return respond(res, 413, 'The message is too long.')

  let submission
  try {
    submission = validatedFields(await readSubmission(req))
  } catch {
    return respond(res, 400, 'We couldn’t read the submission. Please check your entries and try again.')
  }
  if (!submission) return respond(res, 400, 'Check your name, email, subject and message, then try again.')
  if (!env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL) return respond(res, 503, unavailable)

  try {
    const response = await send('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL,
        to: [env.CONTACT_TO_EMAIL || email],
        reply_to: submission.email,
        subject: '[Infibyte enquiry] ' + submission.subject,
        text: 'Name: ' + submission.name + '\nEmail: ' + submission.email + '\n\n' + submission.message,
      }),
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) return respond(res, 502, unavailable)
    const message = await response.json()
    if (!message.id) return respond(res, 502, unavailable)
    return respond(res, 200, 'Your message was accepted for delivery. Thank you for getting in touch.', true)
  } catch {
    return respond(res, 502, unavailable)
  }
}
