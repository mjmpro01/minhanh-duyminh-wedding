# 💖 Wedding Website - Website Tiệc Cưới

Website tiệc cưới đẹp, responsive được xây dựng với Next.js 14, TypeScript, và Tailwind CSS.

## ✨ Tính Năng

- 🏠 **Trang Chủ** - Hero section với hiệu ứng động, timeline tình yêu
- 📅 **Lịch Trình** - Timeline sự kiện ngày cưới  
- ✉️ **RSVP Form** - Form xác nhận tham dự
- 📸 **Thư Viện Ảnh** - Gallery ảnh với lightbox
- 🎁 **Sổ Quà Cưới** - Liên kết registry và thông tin chuyển khoản
- 💬 **Bong Bóng Chat QR** - Nút floating hiển thị QR code mời
- 📱 **Thiết Kế Mobile-First** - Responsive hoàn toàn trên mọi thiết bị
- 🎨 **Thiết Kế Nghệ Thuật** - Gradient đẹp, animation mượt mà, font chữ sang trọng

## 🚀 Bắt Đầu

### Yêu Cầu

- Node.js 18+ và npm

### Cài Đặt

1. Clone hoặc download repository này
2. Cài đặt dependencies:
   ```bash
   npm install
   ```

3. Chạy development server:
   ```bash
   npm run dev
   ```

4. Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt

## 🎨 Tùy Chỉnh

### Cập Nhật Thông Tin Tiệc Cưới

Chỉnh sửa các file sau để cá nhân hóa:

1. **app/page.tsx** - Cập nhật tên cô dâu chú rể, ngày, địa điểm, câu chuyện tình yêu
2. **app/schedule/page.tsx** - Thay đổi thời gian và mô tả sự kiện
3. **app/registry/page.tsx** - Thêm link registry và thông tin thanh toán
4. **components/Navigation.tsx** - Cập nhật tiêu đề website
5. **components/QRChatBubble.tsx** - Thay thông tin địa điểm và thời gian

### Thêm QR Code

1. Tạo QR code tại: https://www.qr-code-generator.com/
2. Lưu file với tên `qr-code.png` vào thư mục `/public/`
3. Mở `components/QRChatBubble.tsx`
4. Bỏ comment dòng Image component (line 108-113)
5. Xóa hoặc comment placeholder div

### Thêm Ảnh Gallery

1. Đặt ảnh vào thư mục `public/images/`
2. Cập nhật `app/gallery/page.tsx` với đường dẫn ảnh thực
3. Bỏ comment Next.js Image components

### Thay Đổi Màu Sắc

- Màu chính: Pink (#EC4899) và Purple
- Chỉnh sửa `tailwind.config.ts` để thay đổi palette màu
- Gradient được định nghĩa trong `app/globals.css`

## 🏗️ Build Production

```bash
npm run build
npm start
```

## 🚀 Deploy

Deploy lên Vercel (khuyến nghị):

```bash
npm install -g vercel
vercel
```

Hoặc deploy lên bất kỳ platform nào hỗ trợ Next.js.

## 📁 Cấu Trúc Project

```
wedding_web/
├── app/
│   ├── gallery/       # Trang thư viện ảnh
│   ├── registry/      # Trang sổ quà cưới
│   ├── rsvp/         # Trang RSVP form
│   ├── schedule/     # Trang lịch trình sự kiện
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Trang chủ
│   └── globals.css   # Global styles + animations
├── components/
│   ├── Navigation.tsx    # Navigation component
│   └── QRChatBubble.tsx # Floating QR code button
├── public/
│   └── images/       # Ảnh tĩnh
└── AGENTS.md        # Development guidelines
```

## 🛠️ Công Nghệ

- **Next.js 14** - React framework với App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS với custom animations
- **Google Fonts** - Playfair Display (display) + Inter (body)
- **React Hooks** - Modern React patterns

## 🎨 Design Features

- ✨ Gradient animations và floating elements
- 💫 Glass morphism effects
- 🌈 Custom color palette (Pink & Purple theme)
- 📱 Mobile-first responsive design
- ⚡ Smooth transitions và hover effects
- 🎭 Custom animations (float, shimmer, fade-in, slide-up)

## 📝 License

Project này là open source và có thể sử dụng cho mục đích cá nhân.

---

Made with ❤️ for your special day | Được tạo với ❤️ cho ngày đặc biệt của bạn
