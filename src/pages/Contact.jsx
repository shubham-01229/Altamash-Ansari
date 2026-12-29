// src/pages/Contact.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Linkedin,
  Instagram,
  ArrowUpRight,
  Send,
  CheckCircle,
} from 'lucide-react'
import PrimaryButton from '../components/ui/PrimaryButton'
import { fadeUp, fadeIn, staggerContainer } from '../hooks/useScrollReveal'
import { cn } from '../utils/cn'

const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: 'altamashansariwork@gmail.com',
    href: 'mailto:altamashansariwork@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Altamash Ansari',
    href: 'https://www.linkedin.com/in/altamash-ansari-154759256?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@altamashh.ansarii',
    href: 'https://www.instagram.com/altamashh.ansarii',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'c41c1657-ee92-4498-b249-92dbdf09a8fe',
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          from_name: 'Altamash Portfolio Contact Form',
        }),
      })

      const data = await response.json()
      if (data.success) {
        setSubmitted(true)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch (err) {
      setError('Network error. Please check your connection and try again.')
    }

    setLoading(false)
  }

  const handleReset = () => {
    setSubmitted(false)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen">

      {/* ── 1. LARGE HERO HEADER ── */}
      <section className="band-paper pt-16 md:pt-[72px]">
        <motion.div
          className="max-w-[1400px] mx-auto px-5 md:px-8 pt-12 md:pt-16 pb-14 md:pb-20 grid lg:grid-cols-12 gap-8 items-end"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <div className="lg:col-span-8">
            <motion.span
              variants={fadeIn}
              custom={0}
              className="section-overline -rotate-2 mb-6"
            >
              Get in Touch
            </motion.span>
            <motion.h1
              variants={fadeUp}
              custom={0.08}
              className="text-white"
              style={{ fontSize: 'clamp(60px, 10vw, 168px)' }}
            >
              Let's Create Something<br />
              <span className="wide text-[0.62em] leading-[1.1]">Influential.</span>
            </motion.h1>
          </div>
          <motion.p
            variants={fadeIn}
            custom={0.16}
            className="lg:col-span-4 text-white text-lg md:text-xl leading-snug font-medium max-w-md lg:pb-3"
          >
            Whether you're a brand looking for your next campaign or a creator wanting to collaborate — let's talk.
          </motion.p>
        </motion.div>
      </section>

      {/* ── 2. FORM + DETAILS ── */}
      <section className="band-paper">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 pb-20 md:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* LEFT — Contact Form */}
          <motion.div
            className="lg:col-span-7 border-t-2 border-white pt-8"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0.1}
          >
              {submitted ? (
                /* Success State */
                <div className="flex flex-col items-start gap-5 py-10">
                  <div className="w-16 h-16 bg-cyan text-ink flex items-center justify-center">
                    <CheckCircle size={30} strokeWidth={2.25} />
                  </div>
                  <h3 className="text-white text-[48px] md:text-[64px]">
                    Message Sent!
                  </h3>
                  <p className="text-white/80 text-lg max-w-sm leading-snug">
                    Thanks for reaching out. I'll get back to you within 24–48 hours.
                  </p>
                  <PrimaryButton
                    onClick={handleReset}
                    variant="ghost"
                    size="md"
                    className="mt-2"
                  >
                    Send Another
                  </PrimaryButton>
                </div>
              ) : (
                /* Contact Form */
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <h2 className="text-white text-[44px] md:text-[60px] mb-3">
                      Send a Message
                    </h2>
                    <p className="text-white/70 text-[15px]">
                      Fill out the form below and I'll respond as soon as possible.
                    </p>
                  </div>

                  {/* 2-Col: Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="contact-name"
                        className="semi text-[13px] text-white"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="bg-transparent border-0 border-b-2 border-white/35 px-0 py-3 text-white text-lg md:text-xl placeholder:text-white/45 focus:outline-none focus:border-white focus:bg-white/[0.04] transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="contact-email"
                        className="semi text-[13px] text-white"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="bg-transparent border-0 border-b-2 border-white/35 px-0 py-3 text-white text-lg md:text-xl placeholder:text-white/45 focus:outline-none focus:border-white focus:bg-white/[0.04] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="contact-subject"
                      className="semi text-[13px] text-white"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Influencer Campaign Inquiry"
                      required
                      className="bg-transparent border-0 border-b-2 border-white/35 px-0 py-3 text-white text-lg md:text-xl placeholder:text-white/45 focus:outline-none focus:border-white focus:bg-white/[0.04] transition-colors"
                    />
                  </div>

                  {/* Message Textarea */}
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="contact-message"
                      className="semi text-[13px] text-white"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell me about your brand, campaign goals, and timeline..."
                      required
                      className="bg-transparent border-0 border-b-2 border-white/35 px-0 py-3 text-white text-lg md:text-xl placeholder:text-white/45 focus:outline-none focus:border-white focus:bg-white/[0.04] transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  {error && (
                    <p className="semi text-[14px] text-white bg-cyan/30 px-4 py-3">{error}</p>
                  )}
                  <div className="pt-2">
                    <PrimaryButton
                      type="submit"
                      size="lg"
                      className="w-full justify-center"
                      icon={loading ? null : <Send size={17} strokeWidth={2.25} />}
                      disabled={loading}
                    >
                      {loading ? 'Sending…' : 'Send Message'}
                    </PrimaryButton>
                  </div>
                </form>
              )}
          </motion.div>

          {/* RIGHT — Contact Details on a cyan block */}
          <motion.div
            className="lg:col-span-5 lg:sticky lg:top-24"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0.2}
          >
            <div className="band-cyan p-6 sm:p-8 md:p-10">
              <span className="section-overline -rotate-2 mb-8">
                Contact Details
              </span>
              <div className="border-t-2 border-white">
                {contactDetails.map(({ icon: Icon, label, value, href, note }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-4 group border-b-2 border-white py-5"
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    <div className="w-12 h-12 bg-ink text-cyan flex items-center justify-center shrink-0 group-hover:bg-paper group-hover:text-ink transition-colors">
                      <Icon size={19} strokeWidth={2} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="semi text-[12px] text-white/75">
                        {label}
                      </div>
                      <div className="font-bold text-white text-[18px] sm:text-[21px] leading-tight [overflow-wrap:anywhere] group-hover:underline underline-offset-4 decoration-2">
                        {value}
                      </div>
                    </div>
                    <ArrowUpRight size={20} strokeWidth={2.5} className="shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
              </div>
            </div>

            {/* Card 2 — Quick Connect (highlighted glass) */}
          </motion.div>

        </div>
      </section>

    </div>
  )
}
