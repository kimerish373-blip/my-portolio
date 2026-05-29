"use client"
import { useState } from 'react'
import Navigation from '../components/navbar'
import Footer from '../components/footer'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    if (form.name && form.email && form.message) {
      setSent(true)
    }
  }

  return (
    <> 
      <Navigation />
      <section className="page-section"
        style={{ paddingTop: '120px' }}
      >
        <h1>Contact Me</h1>
        {sent ? (
          <div className="card text-center">
            <p>✅ Thank you! I'll get back to you soon.</p>
        </div>
      ) : (
        <div className="card contact-form">
          <input
            type="text" name="name" placeholder="Your Name"
            value={form.name} onChange={handleChange}
          />
          <input
            type="email" name="email" placeholder="Your Email"
            value={form.email} onChange={handleChange}
          />
          <textarea
            name="message" placeholder="Your Message" rows={5}
            value={form.message} onChange={handleChange}
          />
          <button className="btn-primary" onClick={handleSubmit}>
            Send Message
          </button>
        </div>
      )}
      <div className="contact-links">
        <p>📧 kimerish373@gmail.com</p>
        <p>📱 +63 991 415 3605</p>
        <p>📍 San Pablo City, Philippines</p>
      </div>
    </section>
      <Footer />
    </>
  )
}