"use client"

import { Navigation } from "@/components/navigation"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Footer } from "@/components/footer"
import { FadeInUp, ZoomIn } from "@/components/scroll-animations"
import Link from "next/link"
import { Palette, Zap, Settings, ArrowRight } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Palette,
      title: "Brand Identity Design",
      description: "Crafting timeless visual identities that reflect your brand's voice and values.",
      features: ["Logo Design", "Brand Guidelines", "Color Palette Development", "Typography Selection"],
    },
    {
      icon: Zap,
      title: "Content Creation & Strategy",
      description: "Designing impactful visuals and campaigns that communicate with purpose.",
      features: ["Social Media Content", "Visual Campaigns", "Content Strategy", "Digital Assets"],
    },
    {
      icon: Settings,
      title: "Media Systems & Consultation",
      description: "Helping organizations structure and manage creative teams for better storytelling.",
      features: ["Media Planning", "Team Consultation", "Process Optimization", "Creative Direction"],
    },
  ]

  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <FadeInUp>
            <h1 className="text-5xl md:text-6xl font-poppins font-bold text-gray-900 text-center mb-4">
              What I <span className="text-red-600">Do</span>
            </h1>
            <p className="text-center font-inter text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive creative services tailored to elevate your brand and amplify your impact
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <ZoomIn key={idx} delay={idx * 100}>
                <div className="group p-8 bg-white rounded-2xl border border-gray-200 hover:shadow-2xl hover:border-red-600 transition-all duration-300">
                  <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors duration-300">
                    <service.icon className="w-8 h-8 text-red-600 group-hover:text-white transition-colors duration-300" />
                  </div>

                  <h3 className="font-poppins font-bold text-2xl mb-3 text-gray-900">{service.title}</h3>
                  <p className="font-inter text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                  <div className="mb-6">
                    <p className="font-poppins font-semibold text-gray-900 mb-3">Includes:</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, fidx) => (
                        <li key={fidx} className="font-inter text-gray-600 flex items-center gap-2">
                          <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="w-full h-1 bg-red-600 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <button className="text-red-600 font-inter font-semibold hover:text-red-700 transition-colors flex items-center gap-2">
                    Learn More <ArrowRight size={16} />
                  </button>
                </div>
              </ZoomIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <FadeInUp>
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
              Ready to create something beautiful and impactful?
            </h2>
            <p className="font-inter text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your vision to life with creative excellence and strategic thinking.
            </p>
            <Link href="/contact" className="p-3 px-8 bg-red-600 rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105 inline-flex items-center gap-2">
              Start a Project
              <ArrowRight size={20} />
            </Link>
          </FadeInUp>
        </div>
      </section>

      <Footer />
    </main>
  )
}
