import { useState } from 'react'

// ─── Google Form Config ────────────────────────────────────────────────────
// Replace each entry.XXXXXXXXX with the real IDs from your Google Form.
// How to find them: open your form → View Page Source (Ctrl+U) → search "entry."
const FORM_ACTION =
  'https://docs.google.com/forms/d/e/1FAIpQLSc7-LsXAi8DbDhLVI0N6cKnlvFR_pqcojEc3ITJQXYKb9Gb6g/formResponse'

const FIELD_MAP = {
  name:    'entry.1186057272', // ← replace with real entry ID for Name
  phone:   'entry.374848343', // ← replace with real entry ID for Phone
  email:   'entry.1652937558', // ← replace with real entry ID for Email
  service: 'entry.289550796', // ← replace with real entry ID for Service
  message: 'entry.1236156490', // ← replace with real entry ID for Message
}
// ──────────────────────────────────────────────────────────────────────────

const WHATSAPP_NUMBER  = import.meta.env.VITE_WHATSAPP_NUMBER  || '916302703422'
const WHATSAPP_MESSAGE = import.meta.env.VITE_WHATSAPP_MESSAGE || "Hi%20NovaSites%2C%20I'm%20interested%20in%20a%20website"
export const WHATSAPP_FALLBACK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

// States: idle | submitting | success | error
export function useFormSubmit() {
  const [status, setStatus] = useState('idle')
  const [error, setError]   = useState(null)

  async function submit(data) {
    setStatus('submitting')
    setError(null)

    // Build FormData mapped to Google Form entry IDs
    const formData = new FormData()
    for (const [field, entryId] of Object.entries(FIELD_MAP)) {
      if (data[field] !== undefined && data[field] !== '') {
        formData.append(entryId, data[field])
      }
    }

    try {
      // no-cors: Google Forms doesn't allow cross-origin reads.
      // The request goes through but the response is opaque (unreadable).
      // We treat any completed fetch as a success.
      await fetch(FORM_ACTION, {
        method: 'POST',
        mode:   'no-cors',
        body:   formData,
      })

      setStatus('success')
    } catch {
      // Only triggers on network failure (offline, DNS error, etc.)
      setStatus('error')
      setError('Network error. Please try again or contact us via WhatsApp.')
    }
  }

  function reset() {
    setStatus('idle')
    setError(null)
  }

  return { status, error, submit, reset }
}
