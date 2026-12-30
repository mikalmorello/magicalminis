import { useState } from 'react'
import { CONTACT_FORM_ID, CONTACT_SUBJECT } from '../../data/contact'
import './contact-form.scss'

function ContactForm() {
  const [status, setStatus] = useState('idle')
  const isOn = CONTACT_FORM_ID !== ''

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!isOn) return
    const form = event.currentTarget
    setStatus('sending')
    try {
      const response = await fetch(`https://formspree.io/f/${CONTACT_FORM_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!response.ok) throw new Error(`Form service answered ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      // The typed message stays in the form so it can be sent again.
      setStatus('failed')
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input type="hidden" name="_subject" value={CONTACT_SUBJECT} />
      {/* Hidden from people; bots that fill it in are ignored by Formspree. */}
      <input className="contact-form__trap" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <label className="contact-form__field">
        Name
        <input type="text" name="name" autoComplete="name" maxLength={100} required />
      </label>
      <label className="contact-form__field">
        Email
        <input type="email" name="email" autoComplete="email" maxLength={200} required />
      </label>
      <label className="contact-form__field">
        Message
        <textarea name="message" rows={6} maxLength={3000} required />
      </label>

      <button type="submit" className="contact-form__send" disabled={!isOn || status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>

      <p className="contact-form__status" role="status">
        {!isOn && 'This form is a preview while we are in beta. Messages are not sent yet.'}
        {status === 'sent' && 'Thank you! Your message is on its way.'}
        {status === 'failed' && 'Your message did not send. Please try again.'}
      </p>
    </form>
  )
}

export default ContactForm
