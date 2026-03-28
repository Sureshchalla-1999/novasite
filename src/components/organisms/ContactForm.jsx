import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { useFormSubmit } from '@/hooks/useFormSubmit'
import { validateContactForm } from '@/utils/formValidator'
import Button from '@/components/atoms/Button'

const SERVICE_OPTIONS = ['Starter Package', 'Growth Package', 'Pro Package', 'Just Exploring']

const inputBase  = 'w-full bg-brand-surface rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm font-body focus:outline-none transition-colors duration-200'
const inputClass = (hasError) =>
  `${inputBase} border ${hasError ? 'border-red-500 focus:border-red-400' : 'border-white/10 focus:border-brand-accent'}`
const labelClass = 'block text-white/70 text-sm font-body mb-1.5'
const errorClass = 'text-red-400 text-xs mt-1.5 flex items-center gap-1'

export default function ContactForm({ source = 'Contact' }) {
  const { status, error, submit, reset } = useFormSubmit()
  const [fields, setFields] = useState({ name: '', phone: '', email: '', service: '', message: '', honeypot: '' })
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    const { name, value } = e.target
    setFields((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (fields.honeypot) return          // Bot trap
    if (status === 'submitting') return  // Prevent double-submit

    const validationErrors = validateContactForm(fields)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      // Scroll to the first error field
      const firstErrorField = Object.keys(validationErrors)[0]
      document.getElementById(firstErrorField)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      document.getElementById(firstErrorField)?.focus()
      return
    }

    const { honeypot, ...payload } = fields
    await submit({ ...payload, source, timestamp: new Date().toISOString() })
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-surface p-8 text-center"
      >
        <CheckCircle2 size={48} className="text-green-400 mx-auto mb-4" />
        <h3 className="font-heading font-bold text-white text-xl mb-2">Message Received!</h3>
        <p className="text-white/60 text-sm mb-6">We'll get back to you within 24 hours. Talk soon!</p>
        <Button onClick={reset} variant="outline" size="sm">Send Another Message</Button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card-surface p-6 md:p-8 space-y-5">
      {/* Honeypot — hidden from real users */}
      <input
        name="honeypot"
        value={fields.honeypot}
        onChange={handleChange}
        tabIndex={-1}
        aria-hidden="true"
        style={{ display: 'none' }}
      />

      {/* Name */}
      <div>
        <label htmlFor="name" className={labelClass}>Your Name *</label>
        <input id="name" name="name" type="text" placeholder="Rajesh Kumar" value={fields.name} onChange={handleChange} className={inputClass(!!errors.name)} />
        {errors.name && <p className={errorClass}>⚠ {errors.name}</p>}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className={labelClass}>Phone Number *</label>
        <input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" value={fields.phone} onChange={handleChange} className={inputClass(!!errors.phone)} />
        {errors.phone && <p className={errorClass}>⚠ {errors.phone}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClass}>Email Address <span className="text-white/30">(optional)</span></label>
        <input id="email" name="email" type="email" placeholder="you@example.com" value={fields.email} onChange={handleChange} className={inputClass(!!errors.email)} />
        {errors.email && <p className={errorClass}>⚠ {errors.email}</p>}
      </div>

      {/* Service */}
      <div>
        <label htmlFor="service" className={labelClass}>I'm interested in *</label>
        <select id="service" name="service" value={fields.service} onChange={handleChange} className={`${inputClass(!!errors.service)} appearance-none`}>
          <option value="">Select a package...</option>
          {SERVICE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        {errors.service && <p className={errorClass}>⚠ {errors.service}</p>}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClass}>Tell us about your business *</label>
        <textarea
          id="message" name="message" rows={4}
          placeholder="I run a gym in Bangalore and need a website with membership plans..."
          value={fields.message} onChange={handleChange}
          className={`${inputClass(!!errors.message)} resize-none`}
        />
        {errors.message && <p className={errorClass}>⚠ {errors.message}</p>}
        <p className="text-white/30 text-xs mt-1 text-right">{fields.message.length}/500</p>
      </div>

      {/* Network error */}
      {status === 'error' && (
        <div className="flex items-center gap-2 text-red-400 text-sm p-3 bg-red-400/10 rounded-lg border border-red-400/20">
          <AlertCircle size={16} />
          <span>{error || 'Something went wrong. Please try WhatsApp instead.'}</span>
        </div>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={status === 'submitting'}>
        {status === 'submitting' ? (
          <><Loader2 size={18} className="animate-spin" /> Sending...</>
        ) : (
          <><Send size={18} /> Send Message</>
        )}
      </Button>
    </form>
  )
}
