"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // Placeholder images - replace with your actual wedding photos
  const images = [
    { id: 1, src: "/images/photo1.jpg", alt: "Wedding photo 1" },
    { id: 2, src: "/images/photo2.jpg", alt: "Wedding photo 2" },
    { id: 3, src: "/images/photo3.jpg", alt: "Wedding photo 3" },
    { id: 4, src: "/images/photo4.jpg", alt: "Wedding photo 4" },
    { id: 5, src: "/images/photo5.jpg", alt: "Wedding photo 5" },
    { id: 6, src: "/images/photo6.jpg", alt: "Wedding photo 6" },
    { id: 7, src: "/images/photo7.jpg", alt: "Wedding photo 7" },
    { id: 8, src: "/images/photo8.jpg", alt: "Wedding photo 8" },
    { id: 9, src: "/images/photo9.jpg", alt: "Wedding photo 9" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center text-gray-800 mb-4 sm:mb-6">
          Photo Gallery
        </h1>
        <p className="text-lg sm:text-xl text-center text-gray-600 mb-8 sm:mb-12">
          Memories from our journey together
        </p>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {images.map((image, index) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(index)}
              className="relative aspect-square bg-white rounded-lg shadow-md overflow-hidden cursor-pointer group hover:shadow-xl transition-shadow"
            >
              {/* Placeholder gradient - replace with actual images */}
              <div
                className="w-full h-full bg-gradient-to-br from-green-200 via-emerald-200 to-green-300 flex items-center justify-center"
              >
                <div className="text-center p-4">
                  <svg
                    className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-white mb-2 sm:mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-white text-sm sm:text-base font-medium">
                    Photo {image.id}
                  </p>
                  <p className="text-white text-xs mt-1">
                    Click to view
                  </p>
                </div>
              </div>
              {/* Uncomment when you have actual images */}
              {/* <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              /> */}
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            >
              <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Previous Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage((prev) =>
                  prev === 0 ? images.length - 1 : prev! - 1
                );
              }}
              className="absolute left-4 text-white hover:text-gray-300 z-10"
            >
              <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Image */}
            <div className="relative max-w-5xl w-full aspect-square bg-gradient-to-br from-green-200 via-emerald-200 to-green-300 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <svg
                  className="w-20 h-20 sm:w-32 sm:h-32 mx-auto text-white mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p className="text-white text-xl font-medium">
                  Photo {images[selectedImage].id}
                </p>
              </div>
              {/* Uncomment when you have actual images */}
              {/* <Image
                src={images[selectedImage].src}
                alt={images[selectedImage].alt}
                fill
                className="object-contain"
              /> */}
            </div>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage((prev) =>
                  prev === images.length - 1 ? 0 : prev! + 1
                );
              }}
              className="absolute right-4 text-white hover:text-gray-300 z-10"
            >
              <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}

        {/* Upload Instructions */}
        <div className="mt-12 sm:mt-16 bg-white rounded-lg shadow-md p-6 sm:p-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
            Add Your Photos
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-4">
            To add your wedding photos, place them in the <code className="bg-gray-100 px-2 py-1 rounded text-sm">/public/images/</code> folder
            and update the image paths in the gallery code.
          </p>
          <p className="text-sm sm:text-base text-gray-500">
            Recommended: Use optimized images (JPG/WebP) for better performance
          </p>
        </div>
      </div>
    </div>
  );
}
