"use client"

import { useState } from "react"
import { X } from "lucide-react"

interface PortfolioItem {
  id: number
  title: string
  category: string
  image: string
  description: string
}

interface PortfolioLightboxProps {
  items: PortfolioItem[]
}

export function PortfolioLightbox({ items }: PortfolioLightboxProps) {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null)
  const [filter, setFilter] = useState("All")

  const categories = ["All", "Branding", "Content", "Social Media", "Web Design"]

  const filteredItems = filter === "All" ? items : items.filter((item) => item.category === filter)

  return (
    <div>
      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-6 py-2 rounded-full font-inter font-semibold transition-all duration-300 ${
              filter === category ? "bg-red-600 text-white" : "bg-gray-100 text-gray-900 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className="group cursor-pointer relative overflow-hidden rounded-2xl bg-gray-100 aspect-square hover:shadow-2xl transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
              <div className="text-center">
                <p className="font-poppins font-bold text-gray-900 text-lg">{item.title}</p>
                <p className="font-inter text-gray-600 text-sm">{item.category}</p>
              </div>
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="font-poppins font-bold text-white text-center">{item.title}</p>
                <p className="font-inter text-gray-200 text-sm text-center mt-2">{item.category}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <div className="sticky top-0 flex justify-end p-4 bg-white border-b border-gray-200">
              <button
                onClick={() => setSelectedItem(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-gray-900" />
              </button>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="mb-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl aspect-video flex items-center justify-center">
                <div className="text-center">
                  <p className="font-poppins font-bold text-gray-900 text-2xl">{selectedItem.title}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="font-poppins font-semibold text-gray-900 mb-2">Project Title</p>
                  <p className="font-inter text-gray-700 text-lg">{selectedItem.title}</p>
                </div>

                <div>
                  <p className="font-poppins font-semibold text-gray-900 mb-2">Category</p>
                  <p className="font-inter text-gray-700">
                    <span className="inline-block px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm font-semibold">
                      {selectedItem.category}
                    </span>
                  </p>
                </div>

                <div>
                  <p className="font-poppins font-semibold text-gray-900 mb-2">Description</p>
                  <p className="font-inter text-gray-700 leading-relaxed">{selectedItem.description}</p>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <button className="btn-primary w-full">View Full Project</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
