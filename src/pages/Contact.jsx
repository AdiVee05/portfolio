import { useState } from 'react'
import { FaGithub, FaLinkedin, FaEnvelope, FaFilePdf } from 'react-icons/fa'
import { profile } from '../data/profile'
import { contact } from '../data/about'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'

export default function Contact() {
  // What's typed in the form, plus the send status: 'idle' | 'sending' | 'sent' | 'error'
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  // Update one field and clear its error as soon as they start typing
  function update(field, value) {
    setForm({ ...form, [field]: value })
    setErrors({ ...errors, [field]: '' })
  }

  // Make sure every field is filled in and the email looks like an email
  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Add your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Add a valid email'
    if (!form.message.trim()) e.message = 'Write a message first'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    if (!validate()) return

    // No form service set up yet: open their email app with everything filled in
    if (!contact.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
      const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
      window.location.href = `mailto:${profile.links.email}?subject=${subject}&body=${body}`
      return
    }

    // Send it to Formspree, which emails it to you
    setStatus('sending')
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Send failed')
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const field =
    'mt-1 w-full rounded-md border-2 border-ink bg-paper px-4 py-2.5 outline-none transition focus:bg-white focus:shadow-[3px_3px_0_0_var(--color-accent)]'

  return (
    <main className="mx-auto max-w-5xl px-5 pb-24">
      <PageHeader title={contact.heading} />

      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
        {/* left: the pitch + direct links */}
        <Reveal>
          <p className="font-display text-2xl leading-snug">{contact.message}</p>
          <div className="mt-8 space-y-3">
            <a href={`mailto:${profile.links.email}`} className="btn w-full justify-start">
              <FaEnvelope /> {profile.links.email}
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn w-full justify-start">
              <FaLinkedin /> Connect on LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn w-full justify-start">
              <FaGithub /> See my code on GitHub
            </a>
            {profile.links.resume && (
              <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn w-full justify-start">
                <FaFilePdf /> Resume (PDF)
              </a>
            )}
          </div>
        </Reveal>

        {/* right: the message form */}
        <Reveal delay={100}>
          <form onSubmit={handleSubmit} noValidate className="panel space-y-5 p-6 sm:p-8">
            <h2 className="comic-title text-4xl">Send a message</h2>

            {status === 'sent' ? (
              <div className="rounded-lg border-2 border-ink bg-marker p-5">
                <p className="font-display text-2xl">Message sent.</p>
                <p className="mt-1">Thanks for reaching out. I'll get back to you soon.</p>
              </div>
            ) : (
              <>
                <label className="block">
                  <span className="text-sm font-semibold">Name</span>
                  <input className={field} value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Jordan Lee" />
                  {errors.name && <span className="mt-1 block text-sm font-medium text-red-700">{errors.name}</span>}
                </label>
                <label className="block">
                  <span className="text-sm font-semibold">Email</span>
                  <input type="email" className={field} value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="jordan@company.com" />
                  {errors.email && <span className="mt-1 block text-sm font-medium text-red-700">{errors.email}</span>}
                </label>
                <label className="block">
                  <span className="text-sm font-semibold">Message</span>
                  <textarea rows={5} className={field} value={form.message} onChange={(e) => update('message', e.target.value)} placeholder="Hey, we have an internship opening..." />
                  {errors.message && <span className="mt-1 block text-sm font-medium text-red-700">{errors.message}</span>}
                </label>
                {status === 'error' && (
                  <p className="text-sm font-medium text-red-700">That didn't send. Try again, or email me directly.</p>
                )}
                <button type="submit" disabled={status === 'sending'} className="btn btn-primary">
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                </button>
              </>
            )}
          </form>
        </Reveal>
      </div>
    </main>
  )
}
