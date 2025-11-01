"use client";

import { useState } from "react";

type EventType = "groom" | "bride" | null;

export default function QRChatBubble() {
  const [openEvent, setOpenEvent] = useState<EventType>(null);

  const events = {
    groom: {
      title: "Đám Cưới Nhà Trai",
      emoji: "🤵",
      color: "from-blue-500 to-blue-600",
      location: "[Địa điểm nhà trai]",
      time: "[Ngày giờ nhà trai]",
      qrPlaceholder: "Đặt QR code nhà trai vào public/qr-groom.png",
    },
    bride: {
      title: "Đám Cưới Nhà Gái",
      emoji: "👰",
      color: "from-pink-500 to-pink-600",
      location: "[Địa điểm nhà gái]",
      time: "[Ngày giờ nhà gái]",
      qrPlaceholder: "Đặt QR code nhà gái vào public/qr-bride.png",
    },
  };

  return (
    <>
      {/* Backdrop - only visible when a popup is open */}
      {openEvent && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setOpenEvent(null)}
        />
      )}

      {/* Floating Chat Bubbles Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        {/* Bride Event Popup */}
        {openEvent === "bride" && (
          <div className="absolute bottom-0 right-full mr-4 w-72 sm:w-80 animate-slide-up">
            <div className="glass-effect rounded-2xl shadow-2xl p-5 border border-pink-200">
              {/* Close Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenEvent(null);
                }}
                className="absolute -top-2 -right-2 w-7 h-7 bg-gray-800 text-white rounded-full hover:bg-gray-900 transition-colors flex items-center justify-center"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Header */}
              <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full mb-3">
                  <span className="text-2xl">👰</span>
                </div>
                <h3 className="font-display text-lg font-bold gradient-text mb-1">
                  Đám Cưới Nhà Gái
                </h3>
                <p className="text-xs text-gray-600">
                  Quét mã QR để xem chi tiết
                </p>
              </div>

              {/* QR Code */}
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl p-3 mb-4">
                <div className="bg-white rounded-lg p-2">
                  <div className="aspect-square bg-white border-2 border-gray-200 rounded flex items-center justify-center">
                    <svg
                      className="w-full h-full p-2 text-gray-800"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm2 2h2v2H7V7zm8-6h8v8h-8V3zm2 2v4h4V5h-4zm2 2h2v2h-2V7zM3 15h8v8H3v-8zm2 2v4h4v-4H5zm2 2h2v2H7v-2zm12-2h2v2h-2v-2zm-2-2h2v2h-2v-2zm2 4h2v2h-2v-2zm-2 2h2v2h-2v-2zm2 2h2v2h-2v-2zm-4-4h2v2h-2v-2zm2-2h2v2h-2v-2z"/>
                    </svg>
                  </div>
                  {/* Uncomment when you have QR code */}
                  {/* <Image
                    src="/qr-bride.png"
                    alt="QR Code Nhà Gái"
                    width={200}
                    height={200}
                    className="w-full h-auto"
                  /> */}
                </div>
              </div>

              {/* Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-start gap-2 text-xs">
                  <span className="text-base">📍</span>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-700">Địa điểm:</p>
                    <p className="text-gray-600">[Địa điểm nhà gái]</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-xs">
                  <span className="text-base">📅</span>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-700">Thời gian:</p>
                    <p className="text-gray-600">[Ngày giờ nhà gái]</p>
                  </div>
                </div>
              </div>

              {/* Switch Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenEvent("groom");
                }}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                🤵 Xem Nhà Trai
              </button>
            </div>
          </div>
        )}

        {/* Groom Event Popup */}
        {openEvent === "groom" && (
          <div className="absolute bottom-20 right-full mr-4 w-72 sm:w-80 animate-slide-up">
            <div className="glass-effect rounded-2xl shadow-2xl p-5 border border-blue-200">
              {/* Close Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenEvent(null);
                }}
                className="absolute -top-2 -right-2 w-7 h-7 bg-gray-800 text-white rounded-full hover:bg-gray-900 transition-colors flex items-center justify-center"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Header */}
              <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mb-3">
                  <span className="text-2xl">🤵</span>
                </div>
                <h3 className="font-display text-lg font-bold gradient-text mb-1">
                  Đám Cưới Nhà Trai
                </h3>
                <p className="text-xs text-gray-600">
                  Quét mã QR để xem chi tiết
                </p>
              </div>

              {/* QR Code */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-3 mb-4">
                <div className="bg-white rounded-lg p-2">
                  <div className="aspect-square bg-white border-2 border-gray-200 rounded flex items-center justify-center">
                    <svg
                      className="w-full h-full p-2 text-gray-800"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm2 2h2v2H7V7zm8-6h8v8h-8V3zm2 2v4h4V5h-4zm2 2h2v2h-2V7zM3 15h8v8H3v-8zm2 2v4h4v-4H5zm2 2h2v2H7v-2zm12-2h2v2h-2v-2zm-2-2h2v2h-2v-2zm2 4h2v2h-2v-2zm-2 2h2v2h-2v-2zm2 2h2v2h-2v-2zm-4-4h2v2h-2v-2zm2-2h2v2h-2v-2z"/>
                    </svg>
                  </div>
                  {/* Uncomment when you have QR code */}
                  {/* <Image
                    src="/qr-groom.png"
                    alt="QR Code Nhà Trai"
                    width={200}
                    height={200}
                    className="w-full h-auto"
                  /> */}
                </div>
              </div>

              {/* Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-start gap-2 text-xs">
                  <span className="text-base">📍</span>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-700">Địa điểm:</p>
                    <p className="text-gray-600">[Địa điểm nhà trai]</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-xs">
                  <span className="text-base">📅</span>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-700">Thời gian:</p>
                    <p className="text-gray-600">[Ngày giờ nhà trai]</p>
                  </div>
                </div>
              </div>

              {/* Switch Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenEvent("bride");
                }}
                className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                👰 Xem Nhà Gái
              </button>
            </div>
          </div>
        )}

        {/* Bride Bubble */}
        <button
          onClick={() => setOpenEvent(openEvent === "bride" ? null : "bride")}
          className={`group relative w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center ${
            openEvent === "bride" ? "ring-4 ring-pink-300 scale-110" : "animate-pulse-slow"
          }`}
          aria-label="QR Code Nhà Gái"
        >
          <span className="text-2xl sm:text-3xl">👰</span>
          
          {/* Tooltip */}
          {openEvent !== "bride" && (
            <span className="absolute right-full mr-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Nhà Gái
            </span>
          )}
          
          {/* Notification Badge */}
          {openEvent !== "bride" && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
              <span className="text-white text-xs font-bold">!</span>
            </span>
          )}
        </button>

        {/* Groom Bubble */}
        <button
          onClick={() => setOpenEvent(openEvent === "groom" ? null : "groom")}
          className={`group relative w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center ${
            openEvent === "groom" ? "ring-4 ring-blue-300 scale-110" : "animate-pulse-slow"
          }`}
          style={openEvent !== "groom" ? { animationDelay: '1s' } : undefined}
          aria-label="QR Code Nhà Trai"
        >
          <span className="text-2xl sm:text-3xl">🤵</span>
          
          {/* Tooltip */}
          {openEvent !== "groom" && (
            <span className="absolute right-full mr-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Nhà Trai
            </span>
          )}
          
          {/* Notification Badge */}
          {openEvent !== "groom" && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
              <span className="text-white text-xs font-bold">!</span>
            </span>
          )}
        </button>
      </div>
    </>
  );
}
