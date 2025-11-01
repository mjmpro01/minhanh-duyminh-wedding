import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section - Enhanced */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
       <div className="absolute inset-0">
          {/* Mobile-only */}
          <div className="block sm:hidden absolute inset-0">
            <Image
              src="/mobile-background-1.jpg"
              alt="Ảnh Cưới (mobile)"
              fill
              className="object-cover object-center"
              priority={false}
            />
          </div>

          {/* Desktop from sm and up */}
          <div className="hidden sm:block absolute inset-0">
            <Image
              src="/background.jpg"
              alt="Ảnh Cưới (desktop)"
              fill
              className="object-cover object-center"
              priority
            />
          </div>
        </div>
        
        {/* Overlay - softer overlay for better photo visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto animate-fade-in">
          {/* Decorative Elements */}
          <div className="mb-8 flex justify-center gap-4">
            <span className="text-3xl sm:text-4xl md:text-5xl animate-pulse-slow">🌿</span>
            <span className="text-4xl sm:text-5xl md:text-6xl animate-pulse-slow" style={{ animationDelay: '1s' }}>💚</span>
            <span className="text-3xl sm:text-4xl md:text-5xl animate-pulse-slow" style={{ animationDelay: '2s' }}>🌿</span>
          </div>

          <h1 className="font-dancing text-5xl sm:text-6xl md:text-6xl font-bold mb-6 sm:mb-8 animate-slide-up text-white drop-shadow-2xl">
             Minh Anh & Duy Minh
          </h1>
          
          {/* <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-2 sm:p-8 md:p-10 mb-8 sm:mb-10 shadow-2xl max-w-2xl mx-auto animate-slide-up border-0 border-green-200/50" style={{ animationDelay: '0.1s' }}>
            <p className="font-dancing text-3xl sm:text-3xl md:text-4xl font-display text-white mb-6">
              Minh Anh & Duy Minh
            </p>
            {/* <div className="space-y-4 text-lg sm:text-xl md:text-2xl text-gray-700">
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📅</span>
                </div>
                <span className="font-medium">[Ngày Cưới]</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">⏰</span>
                </div>
                <span className="font-medium">[Giờ]</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📍</span>
                </div>
                <span className="font-medium">[Địa Điểm]</span>
              </div>
            </div> */}
          {/* </div> */} 
          
          <Link
            href="/rsvp"
            className="inline-block bg-gradient-to-r from-green-600 to-green-700 text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full text-lg sm:text-xl font-semibold shadow-2xl hover:shadow-green-500/50 hover:scale-110 transition-all duration-300 animate-slide-up"
            style={{ animationDelay: '0.6s' }}
          >
            ✨ Tham dự với chúng tôi nhé ✨
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Quick Navigation Section */}
      <section className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-green-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 sm:mb-12 text-gray-800">
            Khám Phá Thêm
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
            <Link href="/schedule" className="group">
              <div className="bg-white rounded-2xl p-8 sm:p-10 text-center card-hover border-2 border-green-100 group-hover:border-green-400 group-hover:shadow-2xl">
                <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-full mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <svg className="w-10 h-10 sm:w-12 sm:h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
                  Lịch Trình
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Xem chi tiết sự kiện
                </p>
              </div>
            </Link>

            <Link href="/rsvp" className="group">
              <div className="bg-white rounded-2xl p-8 sm:p-10 text-center card-hover border-2 border-gray-200 group-hover:border-gray-400 group-hover:shadow-2xl">
                <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <svg className="w-10 h-10 sm:w-12 sm:h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76" />
                  </svg>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
                  Xác Nhận Tham Dự
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  RSVP ngay hôm nay
                </p>
              </div>
            </Link>

            <Link href="/gallery" className="group">
              <div className="bg-white rounded-2xl p-8 sm:p-10 text-center card-hover border-2 border-green-100 group-hover:border-green-400 group-hover:shadow-2xl">
                <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-green-600 to-green-700 rounded-full mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <svg className="w-10 h-10 sm:w-12 sm:h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
                  Thư Viện Ảnh
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Khoảnh khắc đẹp
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Our Story Section - Enhanced */}
      <section className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-6 sm:mb-8 text-gray-800">
            Câu Chuyện Tình Yêu
          </h2>
          
          <div className="text-center mb-8">
            <span className="text-6xl sm:text-7xl">💑</span>
          </div>

          <div className="bg-white rounded-2xl p-8 sm:p-10 md:p-12 shadow-xl border-2 border-green-100">
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed text-center font-light">
              Chúng tôi gặp nhau vào <span className="font-semibold text-green-700">[cách gặp nhau]</span> 
              và từ khoảnh khắc đó, chúng tôi biết rằng đã có điều gì đó đặc biệt bắt đầu.
              Sau <span className="font-semibold text-green-700">[số năm]</span> năm tuyệt vời bên nhau, 
              chúng tôi vô cùng háo hức bước vào chương mới của cuộc đời và rất mong được chia sẻ 
              niềm vui này cùng bạn.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-12 sm:mb-16 text-gray-800">
            Hành Trình Của Chúng Tôi
          </h2>

          <div className="space-y-8 sm:space-y-12">
            {[
              { emoji: "👫", title: "Lần Đầu Gặp Gỡ", desc: "[Năm] - Nơi mọi thứ bắt đầu", color: "from-green-500 to-green-600" },
              { emoji: "💝", title: "Hẹn Hò Đầu Tiên", desc: "[Năm] - Khoảnh khắc đáng nhớ", color: "from-green-600 to-green-700" },
              { emoji: "💍", title: "Lời Cầu Hôn", desc: "[Năm] - Đã nói 'có'", color: "from-gray-600 to-gray-700" },
              { emoji: "💒", title: "Ngày Cưới", desc: "[Năm] - Chúng tôi kết hôn!", color: "from-green-700 to-green-800" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 sm:gap-6 md:gap-8 group">
                <div className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-3xl sm:text-4xl md:text-5xl">{item.emoji}</span>
                </div>
                <div className="flex-1 bg-white rounded-xl p-4 sm:p-6 shadow-md group-hover:shadow-xl transition-all duration-300 border-2 border-green-100">
                  <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-base sm:text-lg text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Details - Enhanced */}
      <section className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-12 sm:mb-16 text-gray-800">
            Chi Tiết Sự Kiện
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {[
              { 
                emoji: "🗓️",
                title: "Thời Gian",
                line1: "[Ngày]",
                line2: "[Giờ]",
                gradient: "from-green-500 to-green-600"
              },
              {
                emoji: "📍",
                title: "Địa Điểm",
                line1: "[Tên Địa Điểm]",
                line2: "[Địa Chỉ]",
                gradient: "from-gray-700 to-gray-900"
              },
              {
                emoji: "👔",
                title: "Trang Phục",
                line1: "[Dress Code]",
                line2: "Lịch sự trang trọng",
                gradient: "from-green-600 to-green-700"
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl card-hover border-2 border-green-100 hover:border-green-300">
                <div className={`inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br ${item.gradient} rounded-full mb-6 shadow-lg`}>
                  <span className="text-4xl sm:text-5xl">{item.emoji}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
                  {item.title}
                </h3>
                <p className="text-base sm:text-lg text-gray-700 font-medium">{item.line1}</p>
                {item.line2 && <p className="text-base sm:text-lg text-gray-600">{item.line2}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced */}
      <section className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 via-gray-50 to-green-50 overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <span className="text-6xl sm:text-7xl md:text-8xl">💚</span>
          </div>
          
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6 sm:mb-8 text-gray-800">
            Chúng Tôi Rất Mong Được Ăn Mừng Cùng Bạn!
          </h2>
          
          <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 mb-8 sm:mb-10 font-light">
            Vui lòng cho chúng tôi biết bạn có thể tham dự
          </p>
          
          <Link
            href="/rsvp"
            className="inline-block bg-gradient-to-r from-green-600 to-green-700 text-white px-10 sm:px-14 py-5 sm:py-6 rounded-full text-lg sm:text-2xl font-bold shadow-2xl hover:shadow-green-500/50 hover:scale-110 transition-all duration-300"
          >
            💌 RSVP Ngay 💌
          </Link>
        </div>
      </section>
    </div>
  );
}
