import Link from "next/link"
import { Mail, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-poppins font-bold text-xl mb-2">The Mosopeoluwa</h3>
            <p className="font-inter text-gray-400">Designing with purpose. Creating for impact.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-inter text-gray-400">
              <li>
                <Link href="/" className="hover:text-red-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-red-600 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-red-600 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-red-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-poppins font-bold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/the_mosopeoluwa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://linkedin.com/in/olatona-mosopeoluwa-a0b829218"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a href="mailto:mohthecreator@gmail.com" className="text-gray-400 hover:text-red-600 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center font-inter text-gray-400">
          <p>© 2025 The Mosopeoluwa — Designed by David Smart.</p>
        </div>
      </div>
    </footer>
  )
}
