import { contact } from '../server/contact.js'

export default function handler(req, res) {
  return contact(req, res)
}
