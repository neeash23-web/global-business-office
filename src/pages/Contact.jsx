
import { useState } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Send,
  MessageSquare,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'

import API_URL from '../config/api'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    propertyType: '',
    date: '',
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState({
    type: '',
    message: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setLoading(true)
    setFeedback({ type: '', message: '' })

    try {
      const response = await fetch(
        `${API_URL}/api/quotes`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        },
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.message || 'Unable to submit your request.',
        )
      }

      setFeedback({
        type: 'success',
        message: result.message,
      })

      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        propertyType: '',
        date: '',
        message: '',
      })
    } catch (error) {
      setFeedback({
        type: 'error',
        message:
          error.message ||
          'Something went wrong. Please try again.',
      })
    } finally {
      setLoading(false)
    }
  }

  const contactDetails = [
    {
      icon: Phone,
      title: 'Call Us',
      detail: '+1 (704) 412-7794',
      link: 'tel:+17044127794',
    },
    {
      icon: Mail,
      title: 'Email Us',
      detail: 'globalbusinessoffice@gmail.com',
      link: 'mailto:globalbusinessoffice@gmail.com',
    },
    {
      icon: MapPin,
      title: 'Our Address',
      detail: '9017 Nina Street, Omaha, NE 68124, USA',
      link: 'https://www.google.com/maps/search/?api=1&query=9017+Nina+Street+Omaha+NE+68124',
    },
    {
      icon: Clock,
      title: 'Service Area',
      detail: 'Omaha, Nebraska and surrounding areas',
      link: null,
    },
  ]

  return (
    <div className="bg-white">
      <section className="bg-[#102B4E] px-6 py-24 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-200">
            Contact Us
          </p>

          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Let's Make Your Space Cleaner
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">
            Have a cleaning project in mind? Contact our team
            or submit a quote request. We would be glad to hear
            from you.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="font-bold uppercase tracking-widest text-blue-700">
              Get In Touch
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#102B4E]">
              We'd Love to Hear From You
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Whether you need residential cleaning, commercial
              janitorial services, carpet cleaning, or another
              cleaning solution, get in touch with us.
            </p>

            <div className="mt-9 space-y-6">
              {contactDetails.map((item) => {
                const Icon = item.icon

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#102B4E]">
                        {item.title}
                      </h3>

                      {item.link ? (
                        <a
                          href={item.link}
                          target={
                            item.link.startsWith('https')
                              ? '_blank'
                              : undefined
                          }
                          rel={
                            item.link.startsWith('https')
                              ? 'noreferrer'
                              : undefined
                          }
                          className="mt-1 block break-words text-sm leading-6 text-gray-600 transition hover:text-blue-700"
                        >
                          {item.detail}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm leading-6 text-gray-600">
                          {item.detail}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-10 rounded-2xl bg-[#102B4E] p-7 text-white">
              <div className="flex items-center gap-3">
                <MessageSquare size={24} />
                <h3 className="text-xl font-bold">
                  Need a Cleaning Quote?
                </h3>
              </div>

              <p className="mt-4 text-sm leading-7 text-blue-100">
                Tell us about your cleaning needs using the
                request form. Our contact details are also
                available if you prefer to reach us directly.
              </p>

              <a
                href="tel:+17044127794"
                className="mt-6 inline-flex items-center gap-2 font-bold text-white hover:text-blue-200"
              >
                Call Our Team
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-100 bg-white p-7 shadow-xl md:p-10 lg:col-span-3">
            <div className="mb-8">
              <h2 className="text-2xl font-extrabold text-[#102B4E]">
                Request a Free Quote
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Complete the form below with your details and
                cleaning requirements.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={150}
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    maxLength={150}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    maxLength={30}
                    placeholder="Enter your phone number"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Service Required *
                  </label>

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">Select a service</option>
                    <option value="Residential Cleaning">Residential Cleaning</option>
                    <option value="Commercial Janitorial Cleaning">Commercial Janitorial Cleaning</option>
                    <option value="Carpet Cleaning">Carpet Cleaning</option>
                    <option value="Floor Cleaning">Floor Cleaning</option>
                    <option value="Window Cleaning">Window Cleaning</option>
                    <option value="Pressure Washing">Pressure Washing</option>
                    <option value="Move-In / Move-Out Cleaning">Move-In / Move-Out Cleaning</option>
                    <option value="Post-Construction Cleaning">Post-Construction Cleaning</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Property Type *
                  </label>

                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">Select property type</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Office">Office</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Preferred Cleaning Date
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toLocaleDateString('en-CA')}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Tell Us About Your Cleaning Needs *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={5000}
                  rows="5"
                  placeholder="Describe the property, size, cleaning requirements, or any additional information..."
                  className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {feedback.message && (
                <div
                  role="alert"
                  className={`flex items-start gap-3 rounded-lg p-4 text-sm ${
                    feedback.type === 'success'
                      ? 'bg-green-50 text-green-800'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle size={20} className="shrink-0" />
                  ) : (
                    <AlertCircle size={20} className="shrink-0" />
                  )}

                  <p>{feedback.message}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#102B4E] px-8 py-4 font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Submitting Request...' : 'Submit Quote Request'}
                <Send size={18} />
              </button>

              <p className="text-center text-xs leading-6 text-gray-500">
                Your quote request will be securely submitted
                and stored in our system.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
