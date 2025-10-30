"use client"

import type React from "react"

import { Navigation } from "@/components/navigation"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Footer } from "@/components/footer"
import { FadeInUp, SlideInLeft, SlideInRight } from "@/components/scroll-animations"
import { useState } from "react"
import { Mail, Phone, MessageSquare, Send } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <FadeInUp>
            <h1 className="text-5xl md:text-6xl font-poppins font-bold text-gray-900 text-center mb-4">
              Let's Create Something <span className="text-red-600">Meaningful</span>
            </h1>
            <p className="text-center font-inter text-gray-600 text-lg max-w-2xl mx-auto">Together</p>
          </FadeInUp>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <SlideInLeft>
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-poppins font-bold text-gray-900 mb-2">Get in Touch</h2>
                  <div className="w-12 h-1 bg-red-600"></div>
                </div>

                <p className="font-inter text-gray-600 text-lg leading-relaxed">
                  Have a project in mind? I'd love to hear about it. Reach out through any of the channels below or fill
                  out the contact form.
                </p>

                <div className="space-y-6">
                  {[
                    {
                      icon: Mail,
                      label: "Email",
                      value: "mohthecreator@gmail.com",
                      href: "mailto:mohthecreator@gmail.com",
                    },
                    {
                      icon: Phone,
                      label: "Phone",
                      value: "+234 701 998 7291",
                      href: "tel:+2347019987291",
                    },
                    {
                      icon: MessageSquare,
                      label: "WhatsApp",
                      value: "+234 701 998 7291",
                      href: "https://wa.me/2347019987291",
                    },
                  ].map((contact, idx) => (
                    <a
                      key={idx}
                      href={contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                      <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-red-600 transition-colors">
                        <contact.icon className="w-6 h-6 text-red-600 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="font-poppins font-semibold text-gray-900">{contact.label}</p>
                        <p className="font-inter text-gray-600">{contact.value}</p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Social Links */}
                <div className="pt-8 border-t border-gray-200">
                  <p className="font-poppins font-semibold text-gray-900 mb-4">Follow Me</p>
                  <div className="flex gap-4 flex-wrap">
                    {[
                      { label: "Instagram", url: "https://instagram.com/the_mosopeoluwa" },
                      { label: "LinkedIn", url: "https://linkedin.com/in/olatona-mosopeoluwa-a0b829218" },
                      { label: "Behance", url: "https://behance.net/olatonamosope" },
                    ].map((social, idx) => (
                      <a
                        key={idx}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-gray-100 hover:bg-red-600 hover:text-white text-gray-900 rounded-lg font-inter font-semibold transition-all duration-300 hover:scale-105"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </SlideInLeft>

            {/* Contact Form */}
            <SlideInRight>
              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
                <h3 className="text-2xl font-poppins font-bold text-gray-900 mb-6">Send Me a Message</h3>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-100 border border-green-600 rounded-lg animate-slide-up">
                    <p className="font-inter text-green-800 font-semibold">
                      Thank you! Your message has been sent successfully.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block font-poppins font-semibold text-gray-900 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg font-inter focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-poppins font-semibold text-gray-900 mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg font-inter focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-poppins font-semibold text-gray-900 mb-2">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg font-inter focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition-all resize-none"
                      // placeholder="Tell me about your project..."
                    ></textarea>
                  </div>

                  <button type="submit" className="w-full p-3 px-8 bg-red-600 rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 py-4">
                    Send Message
                    <Send size={20} />
                  </button>
                </form>
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
