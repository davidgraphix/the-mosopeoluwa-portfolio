"use client"

import { Navigation } from "@/components/navigation"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Footer } from "@/components/footer"
import { FadeInUp, ZoomIn, SlideInRight } from "@/components/scroll-animations"
import { useEffect, useState } from "react"
import { Award, Users, Briefcase } from "lucide-react"
import Image from "next/image"

function Counter({ end, label }: { end: number; label: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let current = 0
    const increment = end / 50
    const timer = setInterval(() => {
      current += increment
      if (current >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 30)

    return () => clearInterval(timer)
  }, [end])

  return (
    <div className="text-center">
      <p className="text-4xl md:text-5xl font-poppins font-bold text-red-600 mb-2">{count}+</p>
      <p className="font-inter text-gray-600">{label}</p>
    </div>
  )
}

export default function About() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <FadeInUp>
            <h1 className="text-5xl md:text-6xl font-poppins font-bold text-gray-900 text-center mb-4">
              About <span className="text-red-600">The Mosopeoluwa</span>
            </h1>
            <p className="text-center font-inter text-gray-600 text-lg max-w-2xl mx-auto">
              Discover the story behind the creative vision
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <ZoomIn>
              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-red-400 rounded-full opacity-20 blur-3xl"></div>
                  <div className="relative w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-gray-100 to-gray-50 rounded-full border-4 border-red-600 flex items-center justify-center shadow-2xl hover:shadow-3xl transition-shadow duration-300">
                    {/* <div className="text-center">
                      <p className="font-poppins font-bold text-gray-900 text-2xl">Olatona</p>
                      <p className="font-inter text-gray-600">Creative Designer</p>
                    </div> */}
                   
                  </div>
                   <Image 
                      src="/about_img2.jpg"
                      alt="Olatona Profile"
                      fill
                      className="object-cover rounded-full border-4 border-red-600"
                    />
                </div>
              </div>
            </ZoomIn>

            {/* Bio Content */}
            <SlideInRight>
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl md:text-4xl font-poppins font-bold text-gray-900 mb-4">
                    Multi-Disciplinary Creative Professional
                  </h2>
                  <div className="w-12 h-1 bg-red-600 mb-6"></div>
                </div>

                <p className="font-inter text-gray-700 leading-relaxed text-lg">
                  Mosopeoluwa is a multi-disciplinary media professional passionate about creativity, communication, and
                  purpose. I combine design, storytelling, and strategy to create visuals and content that inspire
                  transformation and excellence.
                </p>

                <p className="font-inter text-gray-700 leading-relaxed text-lg">
                  As a graphic designer, content creator, and media strategist, I've worked across faith-based and
                  creative organizations, designing brand identities, managing digital content, and building media
                  systems that amplify impact. My work bridges creativity and ministry, proving that media can be both
                  beautiful and deeply meaningful.
                </p>

                <p className="font-inter text-gray-700 leading-relaxed text-lg">
                  Through my brand, Ace Creatives, I mentor young designers and help them create with purpose. Every
                  project I take on reflects my belief that design should not only look good — it should do good and
                  communicate.
                </p>

                <div className="pt-4">
                  <a
                    href="https://behance.net/olatonamosope"
                    target="_blank"
                    rel="noopener noreferrer"
                    className=" p-3 px-8 bg-red-600 rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
                  >
                    View My Work on Behance
                  </a>
                </div>
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FadeInUp delay={0}>
              <Counter end={5} label="Years of Experience" />
            </FadeInUp>
            <FadeInUp delay={100}>
              <Counter end={50} label="Brands Worked With" />
            </FadeInUp>
            <FadeInUp delay={200}>
              <Counter end={100} label="Projects Completed" />
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Skills & Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeInUp>
            <h2 className="text-gray-900 text-xl font-semibold text-center mb-12">Core Values & Expertise</h2>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Excellence",
                desc: "Committed to delivering premium quality in every project",
              },
              {
                icon: Users,
                title: "Collaboration",
                desc: "Working closely with clients to bring their vision to life",
              },
              {
                icon: Briefcase,
                title: "Purpose-Driven",
                desc: "Creating work that makes a meaningful impact",
              },
            ].map((item, idx) => (
              <ZoomIn key={idx} delay={idx * 100}>
                <div className="p-8 bg-white rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300 group">
                  <item.icon className="w-12 h-12 text-red-600 mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="font-poppins font-bold text-xl mb-3 text-gray-900">{item.title}</h3>
                  <p className="font-inter text-gray-600">{item.desc}</p>
                </div>
              </ZoomIn>
            ))}
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <FadeInUp>
            <h2 className="text-3xl font-poppins font-bold mb-8">Connect With Me</h2>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { label: "Instagram", url: "https://instagram.com/the_mosopeoluwa" },
                { label: "LinkedIn", url: "https://linkedin.com/in/olatona-mosopeoluwa-a0b829218" },
                { label: "Behance", url: "https://behance.net/olatonamosope" },
                { label: "Email", url: "mailto:mohthecreator@gmail.com" },
              ].map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-inter font-semibold transition-all duration-300 hover:scale-105"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

      <Footer />
    </main>
  )
}
