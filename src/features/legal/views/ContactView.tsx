import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { Input, Label, Button } from '@components/ui'
import { LegalPageLayout } from '../components'

const SUPPORT_EMAIL = 'support@v1service.example'
const SUPPORT_PHONE = '+91 98765 43210'

export function ContactView() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const subject = encodeURIComponent(`Support request from ${name || 'a V1 Service user'}`)
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`)
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <LegalPageLayout title="Contact Us">
      <p>
        We're happy to help with anything — an order that went wrong, a question about your
        shop's subscription, or just feedback on the app.
      </p>

      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-3">
        <a href={`mailto:${SUPPORT_EMAIL}`} className="flex items-center gap-2 text-sm text-foreground hover:text-primary">
          <Mail className="h-4 w-4 text-muted-foreground" />
          {SUPPORT_EMAIL}
        </a>
        <a href={`tel:${SUPPORT_PHONE.replace(/\s/g, '')}`} className="flex items-center gap-2 text-sm text-foreground hover:text-primary">
          <Phone className="h-4 w-4 text-muted-foreground" />
          {SUPPORT_PHONE}
        </a>
        <span className="flex items-center gap-2 text-sm text-foreground">
          <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
          Mon–Sat, 9 AM–7 PM IST
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4" noValidate>
        <h2 className="font-display text-sm font-semibold text-foreground">Send us a message</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="contact-name">Your name</Label>
            <Input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="contact-email">Your email</Label>
            <Input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-message">Message</Label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="rounded-xl border border-input bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="Tell us what's going on…"
          />
        </div>
        <Button type="submit" className="self-start">
          <Send className="h-4 w-4" />
          Send Message
        </Button>
        <p className="text-xs text-muted-foreground">
          This opens your email app with the message pre-filled — we don't have a support ticket
          system yet, so email is the fastest way to reach us.
        </p>
      </form>
    </LegalPageLayout>
  )
}
