"use client";

import { useState } from "react";

export default function RSVP() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    event: "",
    attending: "",
    guests: "1",
    dietaryRestrictions: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would typically send data to an API
    console.log("RSVP Data:", formData);
    
    // Show success message
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        event: "",
        attending: "",
        guests: "1",
        dietaryRestrictions: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 sm:mb-6">
          <span className="gradient-text">RSVP</span>
        </h1>
        <p className="text-lg sm:text-xl text-center text-gray-600 mb-8 sm:mb-12">
          Vui lòng cho chúng tôi biết bạn có thể tham dự ngày trọng đại của chúng tôi
        </p>

        {submitted ? (
          <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 sm:p-8 text-center">
            <svg
              className="w-16 h-16 sm:w-20 sm:h-20 text-green-500 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-green-800 mb-2">
              Cảm Ơn Bạn!
            </h2>
            <p className="text-base sm:text-lg text-green-700">
              Chúng tôi đã nhận được xác nhận của bạn. Rất mong được gặp bạn!
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-lg shadow-md p-6 sm:p-8 md:p-10"
          >
            <div className="space-y-4 sm:space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                  Họ và Tên *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Nguyễn Văn A"
                  className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-base"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="email@example.com"
                  className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-base"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                  Số Điện Thoại
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-base"
                />
              </div>

              <div>
                <label htmlFor="event" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                  Bạn muốn tham dự sự kiện nào? *
                </label>
                <select
                  id="event"
                  name="event"
                  value={formData.event}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-base"
                >
                  <option value="">Vui lòng chọn</option>
                  <option value="groom">🤵 Đám cưới nhà trai ([Ngày])</option>
                  <option value="bride">👰 Đám cưới nhà gái ([Ngày])</option>
                  <option value="both">💑 Cả hai sự kiện</option>
                </select>
              </div>

              <div>
                <label htmlFor="attending" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                  Bạn có thể tham dự không? *
                </label>
                <select
                  id="attending"
                  name="attending"
                  value={formData.attending}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-base"
                >
                  <option value="">Vui lòng chọn</option>
                  <option value="yes">✅ Vui lòng tham dự</option>
                  <option value="no">❌ Rất tiếc không thể tham dự</option>
                </select>
              </div>

              {formData.attending === "yes" && (
                <>
                  <div>
                    <label htmlFor="guests" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                      Số Lượng Khách
                    </label>
                    <select
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-base"
                    >
                      <option value="1">1 Người</option>
                      <option value="2">2 Người</option>
                      <option value="3">3 Người</option>
                      <option value="4">4 Người</option>
                      <option value="5">5+ Người</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="dietaryRestrictions" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                      Yêu Cầu Ăn Uống
                    </label>
                    <input
                      type="text"
                      id="dietaryRestrictions"
                      name="dietaryRestrictions"
                      value={formData.dietaryRestrictions}
                      onChange={handleChange}
                      placeholder="Chay, dị ứng thực phẩm, v.v."
                      className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-base"
                    />
                  </div>
                </>
              )}

              <div>
                <label htmlFor="message" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                  Lời Nhắn Đến Cô Dâu Chú Rể
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Gửi lời chúc phúc của bạn..."
                  className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-base resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                💌 Gửi Xác Nhận
              </button>
            </div>
          </form>
        )}

        <div className="text-center mt-6 sm:mt-8">
          <p className="text-sm sm:text-base text-gray-600 mb-2">
          Vui lòng xác nhận trước ngày <span className="font-semibold text-green-600">[Hạn chót RSVP]</span>
          </p>
          <p className="text-xs sm:text-sm text-gray-500">
            Nếu có thắc mắc, vui lòng liên hệ: [Số điện thoại]
          </p>
        </div>
      </div>
    </div>
  );
}
