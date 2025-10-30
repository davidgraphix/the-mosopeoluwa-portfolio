"use client"

import { Navigation } from "@/components/navigation"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Footer } from "@/components/footer"
import { PortfolioLightbox } from "@/components/portfolio-lightbox"
import { FadeInUp } from "@/components/scroll-animations"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function Portfolio() {
  const portfolioItems = [
    {
      id: 1,
      title: "Faith-Based Brand Identity",
      category: "Branding",
      image: "/portfolio/1.jpg",
      description:
        "Complete brand identity design for a faith-based organization including logo, color palette, and brand guidelines.",
    },
    {
      id: 2,
      title: "Social Media Campaign",
      category: "Social Media",
      image: "/portfolio/2.jpg",
      description: "Comprehensive social media campaign with custom graphics, animations, and content strategy.",
    },
    {
      id: 3,
      title: "Content Creation Series",
      category: "Content",
      image: "/portfolio/3.jpg",
      description: "Series of high-quality visual content designed for digital platforms and marketing materials.",
    },
    {
      id: 4,
      title: "Corporate Branding",
      category: "Branding",
      image: "/portfolio/4.jpg",
      description: "Full corporate branding package including logo, business cards, letterhead, and brand standards.",
    },
    {
      id: 5,
      title: "Digital Marketing Assets",
      category: "Social Media",
      image: "/portfolio/5.jpg",
      description: "Collection of digital marketing assets optimized for various social media platforms.",
    },
    {
      id: 6,
      title: "Web Design Project",
      category: "Web Design",
      image: "/portfolio/6.jpg",
      description: "Modern, responsive web design with focus on user experience and visual hierarchy.",
    },
    {
      id: 7,
      title: "Print Design Collection",
      category: "Content",
      image: "/portfolio/7.jpg",
      description: "Professional print designs including brochures, flyers, and promotional materials.",
    },
    {
      id: 8,
      title: "Brand Refresh Project",
      category: "Branding",
      image: "/portfolio/8.jpg",
      description: "Complete brand refresh for an established company with modern visual identity.",
    },
    {
      id: 9,
      title: "Content Strategy Campaign",
      category: "Content",
      image: "/portfolio/9.jpg",
      description: "Strategic content creation and visual storytelling for brand awareness and engagement.",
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
              My <span className="text-red-600">Portfolio</span>
            </h1>
            <p className="text-center font-inter text-gray-600 text-lg max-w-2xl mx-auto">
              Explore a selection of my recent creative work across branding, content, and digital design
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <PortfolioLightbox items={portfolioItems} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <FadeInUp>
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">Interested in working together?</h2>
            <p className="font-inter text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss your next project and create something extraordinary.
            </p>
            <Link href="/contact" className="p-3 px-8 bg-red-600 rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105 inline-flex items-center gap-2">
              Get in Touch
              <ArrowRight size={20} />
            </Link>
          </FadeInUp>
        </div>
      </section>

      <Footer />
    </main>
  )
}
