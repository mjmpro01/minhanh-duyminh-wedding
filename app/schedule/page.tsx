"use client";

import { useState } from "react";

export default function Schedule() {
  const [selectedEvent, setSelectedEvent] = useState<"groom" | "bride">("groom");

  const groomEvents = [
    {
      time: "14:00",
      title: "Khách Đến",
      description: "Quý khách vui lòng đến và nhận chỗ ngồi",
      icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    },
    {
      time: "15:00",
      title: "Lễ Thành Hôn",
      description: "Lễ cưới chính thức bắt đầu",
      icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
    },
    {
      time: "16:00",
      title: "Chụp Ảnh Lưu Niệm",
      description: "Chụp ảnh cùng cô dâu chú rể",
      icon: "M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z",
    },
    {
      time: "17:00",
      title: "Tiệc Chiêu Đãi",
      description: "Dùng bữa và giao lưu",
      icon: "M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z",
    },
    {
      time: "19:00",
      title: "Giải Trí",
      description: "Các tiết mục văn nghệ và trò chơi",
      icon: "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3",
    },
    {
      time: "20:00",
      title: "Kết Thúc",
      description: "Chào tạm biệt và cảm ơn",
      icon: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    },
  ];

  const brideEvents = [
    {
      time: "11:00",
      title: "Đón Khách",
      description: "Quý khách vui lòng đến và nhận chỗ ngồi",
      icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    },
    {
      time: "12:00",
      title: "Lễ Vu Quy",
      description: "Lễ vu quy và rước dâu",
      icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
    },
    {
      time: "13:00",
      title: "Chụp Ảnh",
      description: "Chụp ảnh cùng gia đình hai bên",
      icon: "M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z",
    },
    {
      time: "13:30",
      title: "Tiệc Trưa",
      description: "Dùng bữa trưa và ăn mừng",
      icon: "M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z",
    },
    {
      time: "15:00",
      title: "Giao Lưu",
      description: "Trò chuyện và chúc phúc",
      icon: "M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z",
    },
  ];

  const events = selectedEvent === "groom" ? groomEvents : brideEvents;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 sm:mb-6 animate-fade-in">
          <span className="gradient-text">Lịch Trình Tiệc Cưới</span>
        </h1>
        <p className="text-lg sm:text-xl text-center text-gray-600 mb-8 sm:mb-12 animate-fade-in">
          Chọn sự kiện để xem lịch trình chi tiết
        </p>

        {/* Event Selector Tabs */}
        <div className="flex gap-4 mb-8 sm:mb-12 max-w-2xl mx-auto">
          <button
            onClick={() => setSelectedEvent("groom")}
            className={`flex-1 py-4 px-6 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 ${
              selectedEvent === "groom"
                ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg scale-105"
                : "glass-effect text-gray-700 hover:shadow-md hover:scale-102"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl">🤵</span>
              <span>Đám Cưới Nhà Trai</span>
            </div>
            <div className="text-sm mt-1 opacity-90">[Ngày - Địa điểm nhà trai]</div>
          </button>

          <button
            onClick={() => setSelectedEvent("bride")}
            className={`flex-1 py-4 px-6 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 ${
              selectedEvent === "bride"
                ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg scale-105"
                : "glass-effect text-gray-700 hover:shadow-md hover:scale-102"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl">👰</span>
              <span>Đám Cưới Nhà Gái</span>
            </div>
            <div className="text-sm mt-1 opacity-90">[Ngày - Địa điểm nhà gái]</div>
          </button>
        </div>

        {/* Event Timeline */}
        <div className="space-y-6 sm:space-y-8 animate-slide-up">
          {events.map((event, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 hover:shadow-xl transition-all duration-300 card-hover"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className={`flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-lg ${
                    selectedEvent === "groom"
                      ? "bg-gradient-to-br from-green-500 to-green-600"
                      : "bg-gradient-to-br from-emerald-500 to-emerald-600"
                  }`}>
                    <svg
                      className="w-6 h-6 sm:w-8 sm:h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={event.icon}
                      />
                    </svg>
                  </div>
                  <div className="flex-shrink-0">
                    <p className={`text-xl sm:text-2xl font-bold ${
                      selectedEvent === "groom" ? "text-green-600" : "text-emerald-600"
                    }`}>
                      {event.time}
                    </p>
                  </div>
                </div>
                <div className="flex-1 sm:ml-4">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold gradient-text mb-1 sm:mb-2">
                    {event.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Important Notes */}
        <div className="mt-12 sm:mt-16 glass-effect rounded-2xl shadow-lg p-6 sm:p-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold gradient-text mb-6">
            📋 Lưu Ý Quan Trọng
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-lg text-green-600 mb-3 flex items-center gap-2">
                <span>🤵</span> Nhà Trai
              </h3>
              <ul className="space-y-2 text-sm sm:text-base text-gray-600">
              <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">•</span>
              <span>Vui lòng đến trước 30 phút</span>
              </li>
              <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">•</span>
              <span>Có bãi đậu xe miễn phí</span>
              </li>
              <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">•</span>
              <span>Địa điểm có thang máy</span>
              </li>
              <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">•</span>
              <span>Tiệc buffet sẽ được phục vụ</span>
              </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg text-emerald-600 mb-3 flex items-center gap-2">
                <span>👰</span> Nhà Gái
              </h3>
              <ul className="space-y-2 text-sm sm:text-base text-gray-600">
              <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-1">•</span>
              <span>Vui lòng đến trước 30 phút</span>
              </li>
              <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-1">•</span>
              <span>Có bãi đậu xe miễn phí</span>
              </li>
              <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-1">•</span>
              <span>Địa điểm dễ tiếp cận</span>
              </li>
              <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-1">•</span>
              <span>Bữa trưa sẽ được phục vụ</span>
              </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
