"use client"

import { Navigation } from "@/components/navigation"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Footer } from "@/components/footer"
import { Typewriter } from "@/components/typewriter"
import { FadeInUp, ZoomIn, SlideInLeft, SlideInRight } from "@/components/scroll-animations"
import Link from "next/link"
import { ArrowRight, Sparkles, Zap, Target } from "lucide-react"
import Image from "next/image"

export default function Home() {
  const typewriterWords = ["Creative Graphic Designer", "Brand & Media Strategist", "Content Creator", "Visual-Grapher"]

  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-white to-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <SlideInLeft delay={0}>
              <div className="space-y-6">
                <div>
                  <p className="font-inter text-red-600 font-semibold mb-2 animate-fade-in">Welcome to my portfolio</p>
                  <h1 className="text-5xl md:text-6xl font-poppins font-bold text-gray-900 leading-tight mb-4 animate-slide-up">
                    Olatona Samson Mosopeoluwa
                  </h1>
                  <p className="text-2xl md:text-3xl font-poppins font-semibold text-gray-700">
                    <Typewriter words={typewriterWords} speed={80} delayBetweenWords={2500} />
                  </p>
                </div>

                <p className="text-lg font-inter text-gray-600 leading-relaxed max-w-lg">
                  Designing with purpose. Creating for impact. I combine design, storytelling, and strategy to create
                  visuals and content that inspire transformation and excellence.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link href="/contact" className="p-3 px-8 bg-red-600 text-white font-semibold hover:bg-red-700 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105">
                    Contact Me
                    <ArrowRight size={20} />
                  </Link>
                  <Link href="/portfolio" className="p-3 px-8 bg-gray-900 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105">
                    View My Works
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </SlideInLeft>

            {/* Right Visual */}
            <SlideInRight delay={200}>
              <div className="hidden lg:flex items-center justify-center">
                <div className="relative w-95 h-95">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-red-400 rounded-3xl opacity-20 blur-3xl animate-pulse"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-blue-700 rounded-3xl opacity-10 blur-2xl"></div>
                  {/* <div className="relative w-full h-full bg-gradient-to-br from-gray-100 to-gray-50 rounded-3xl flex items-center justify-center border border-gray-200 shadow-2xl hover:shadow-3xl transition-shadow duration-300">
                    <div className="text-center">
                      <Sparkles className="w-16 h-16 text-red-600 mx-auto mb-4 animate-bounce" />
                      <p className="font-poppins font-bold text-gray-900">Creative Excellence</p>
                    </div>
                  </div> */}
                  <Image
                    src="/hero_img.jpg"
                    alt="Hero Image"
                    fill
                    className="object-cover rounded-3xl border border-gray-200 shadow-2xl hover:shadow-3xl transition-shadow duration-300"
                  />
                </div>
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Sparkles, title: "Creativity", desc: "Innovative designs that stand out" },
              { icon: Zap, title: "Strategy", desc: "Purpose-driven creative solutions" },
              { icon: Target, title: "Purpose", desc: "Impact-focused visual storytelling" },
            ].map((item, idx) => (
              <ZoomIn key={idx} delay={idx * 100}>
                <div className="p-8 bg-gray-50 rounded-2xl border border-gray-200 hover:border-red-600 hover:shadow-lg transition-all duration-300 text-center group">
                  <item.icon className="w-12 h-12 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="font-poppins font-bold text-xl mb-2 text-gray-900">{item.title}</h3>
                  <p className="font-inter text-gray-600">{item.desc}</p>
                </div>
              </ZoomIn>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <FadeInUp>
            <div className="text-center mb-12">
              <h2 className="section-title">What I Do</h2>
              <p className="font-inter text-gray-600 text-lg max-w-2xl mx-auto">
                Comprehensive creative services tailored to elevate your brand
              </p>
            </div>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Brand Identity Design", desc: "Crafting timeless visual identities" },
              { title: "Content Creation", desc: "Impactful visuals and campaigns" },
              { title: "Media Systems", desc: "Strategic creative consultation" },
            ].map((service, idx) => (
              <FadeInUp key={idx} delay={idx * 100}>
                <div className="p-8 bg-white rounded-2xl border border-gray-200 hover:shadow-xl hover:border-red-600 transition-all duration-300 group">
                  <div className="w-12 h-1 bg-red-600 mb-4 group-hover:w-16 transition-all duration-300"></div>
                  <h3 className="font-poppins font-bold text-xl mb-3 text-gray-900">{service.title}</h3>
                  <p className="font-inter text-gray-600 mb-4">{service.desc}</p>
                  <Link
                    href="/services"
                    className="text-red-600 font-inter font-semibold hover:text-red-700 transition-colors"
                  >
                    Learn More →
                  </Link>
                </div>
              </FadeInUp>
            ))}
          </div>

          <div className="text-center mt-12">
            <FadeInUp>
              <Link href="/services" className="p-3 px-8 bg-red-600 text-white font-semibold hover:bg-red-700 rounded-lg transition-all duration-300 hover:scale-105 inline-flex items-center gap-2">
                Explore All Services
                <ArrowRight size={20} />
              </Link>
            </FadeInUp>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
