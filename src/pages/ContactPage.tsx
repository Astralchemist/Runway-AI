"use client"

import type React from "react"
import { useState } from "react"

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    challenge: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSubmitStatus("success")
      setFormData({
        name: "",
        email: "",
        company: "",
        challenge: "",
      })
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-semibold mb-8 leading-tight">
            Discover $1.2M in missed opportunities in 15 minutes without consultants
          </h1>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Average client discovers $1.2M in missed opportunities during our 15-minute audit. 
            Free profit analysis included.
          </p>
        </div>
      </section>

      <div className="pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-3xl font-semibold mb-8 leading-tight text-gray-900">Send us a message</h2>
              
              {submitStatus === "success" && (
                <div className="mb-6 p-4 border border-green-500 bg-green-500/10 rounded-lg text-green-400">
                  Thank you! We'll get back to you within 24 hours.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-6 p-4 border border-red-500 bg-red-500/10 rounded-lg text-red-400">
                  Something went wrong. Please try again or email us directly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-white focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-white focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-white focus:outline-none transition-colors"
                    placeholder="Your company"
                  />
                </div>

                <div>
                  <label htmlFor="challenge" className="block text-sm font-medium mb-2">
                    What's your biggest financial reporting challenge? *
                  </label>
                  <textarea
                    id="challenge"
                    name="challenge"
                    value={formData.challenge}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-white focus:outline-none transition-colors resize-none"
                    placeholder="Describe your main challenge..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-semibold mb-8 leading-tight">Other ways to reach us</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold mb-3 leading-tight">Get a Demo</h3>
                  <p className="text-base text-gray-400 mb-4 leading-relaxed">
                    See Runway AI in action with a personalized demo.
                  </p>
                  <button className="px-6 py-2 border border-gray-600 rounded-lg hover:border-gray-400 transition-colors">
                    See Live Demo
                  </button>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 leading-tight">Talk to Sales</h3>
                  <p className="text-base text-gray-400 mb-2 leading-relaxed">
                    Ready to get started? Speak with our sales team.
                  </p>
                  <a 
                    href="mailto:sales@runway-ai.com"
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    sales@runway-ai.com
                  </a>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="mt-12 p-6 border border-gray-800 rounded-lg">
                <h3 className="text-lg font-semibold mb-4 leading-tight">Why choose us?</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Average profit increase:</span>
                    <span>23% in 90 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Setup time:</span>
                    <span>Under 5 minutes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Hidden costs found:</span>
                    <span>$1.2M average</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage