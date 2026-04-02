# Homepage SAA - Specification

## 1. Screen Overview
- **Screen Name:** Homepage SAA
- **Purpose:** Trang chủ hệ thống Sun Annual Awards 2025, giới thiệu sự kiện, đếm ngược thời gian, hiển thị danh sách giải thưởng và quảng bá Sun* Kudos
- **User Access:** Người dùng đã đăng nhập qua Google OAuth
- **Navigation:** Sau khi đăng nhập thành công từ trang Login, hoặc truy cập trực tiếp qua URL trang chủ

## 2. UI Elements

### 2.1 A1_Header (Thanh điều hướng chính)
- **Type:** Navigation bar
- **Description:** Header điều hướng chính gồm logo, các link và icon chức năng
- **Sub-elements:**
  - A1.1_Logo: Logo SAA (64x60px), click về trang chủ
  - A1.2_About SAA 2025: Link menu (selected state: màu vàng/underline)
  - A1.3_Awards Information: Link menu (hover state: highlight)
  - A1.5_Sun* Kudos: Link menu (normal state: text thông thường)
  - A1.6_Notification: Icon chuông (40x40px), badge đỏ khi có thông báo chưa đọc
  - A1.7_Language: Nút chọn ngôn ngữ 'VN', options: VN/EN
  - A1.8_Account: Icon tài khoản (40x40px), mở menu Profile/Sign out/Admin Dashboard
- **Position:** Trên cùng, cố định

### 2.2 3.5_Keyvisual (Hero Banner)
- **Type:** Hero banner
- **Description:** Banner chính giới thiệu chủ đề 'ROOT FURTHER' với đồng hồ đếm ngược
- **Sub-elements:** Tiêu đề 'ROOT FURTHER', đồng hồ đếm ngược, thông tin sự kiện, nút CTA
- **Position:** Phía trên, dưới Header

### 2.3 B1_Countdown time (Đếm ngược)
- **Type:** Countdown
- **Description:** Đồng hồ đếm ngược đến thời điểm sự kiện bắt đầu. Mốc thời gian cấu hình qua biến môi trường (ISO-8601).
- **Sub-elements:**
  - B1.2_Coming soon: Label 'Coming soon', ẩn khi countdown về 0
  - B1.3_Countdown: 3 nhóm số (Days/Hours/Minutes), luôn hiển thị 2 chữ số (0-padding)
- **Default Value:** Hiển thị số ngày/giờ/phút còn lại, 0-padding

### 2.4 B2_Thông tin sự kiện
- **Type:** Info block (static)
- **Description:** Hiển thị thời gian và địa điểm sự kiện
  - 'Thời gian: 18h30'
  - 'Địa điểm: Nhà hát nghệ thuật quân đội'
  - 'Tường thuật trực tiếp tại Group Facebook Sun* Family'
- **Position:** Trong Hero banner

### 2.5 B3_Call-To-Action (CTA buttons)
- **Type:** Button group
- **Description:** 2 nút CTA: 'ABOUT AWARDS' (nút vàng) và 'ABOUT KUDOS' (nút viền). 2 nút có hiển thị thay đổi theo state như nhau.
- **Position:** Trong Hero banner, dưới thông tin sự kiện

### 2.6 B4_Content (Mô tả Root Further)
- **Type:** Info block (static)
- **Description:** Đoạn mô tả 'Root Further' giải thích tinh thần chương trình. Không tương tác.
- **Position:** Dưới Hero banner

### 2.7 C1_Header Giải thưởng
- **Type:** Info block (static)
- **Description:** Tiêu đề section giải thưởng: 'Sun* annual awards 2025' (caption), 'Hệ thống giải thưởng' (tiêu đề), mô tả phụ. Không tương tác.
- **Position:** Trên danh sách giải thưởng

### 2.8 C2_Award list (Danh sách giải thưởng)
- **Type:** Card grid
- **Description:** Lưới thẻ giải thưởng. Mỗi thẻ gồm: hình vuông, tiêu đề, mô tả ngắn (tối đa 2 dòng, quá dài hiển thị '...'), link 'Chi tiết'
- **Cards (finite enumerated):**
  - C2.1 Top Talent
  - C2.2 Top Project
  - C2.3 Top Project Leader
  - C2.4 Best Manager
  - C2.5 Signature 2025 - Creator
  - C2.6 MVP (Most Valuable Person)
- **Responsive:** Mobile/Tablet: grid 2 cột; Desktop: grid 3 cột
- **Position:** Giữa trang

### 2.9 D1_Sunkudos (Quảng bá Sun* Kudos)
- **Type:** Promo card
- **Description:** Khối quảng bá 'Sun* Kudos' với tiêu đề 'Sun* Kudos', label 'Phong trào ghi nhận', mô tả ngắn, hình ảnh minh họa, nút 'Chi tiết'
- **Position:** Dưới danh sách giải thưởng

### 2.10 6_Widget Button (Nút hành động nhanh)
- **Type:** Floating action button
- **Description:** Pill 105x64px nền vàng, bo tròn, cố định mép phải bên dưới. Icon bút chì (trái), '/' (phân cách), icon SAA (phải).
- **Position:** Cố định, mép phải dưới màn hình

### 2.11 7_Footer
- **Type:** Footer navigation
- **Description:** Logo SAA, liên kết ('About SAA 2025', 'Awards Information', 'Sun* Kudos', 'Tiêu chuẩn chung'), bản quyền 'Bản quyền thuộc về Sun* © 2025'
- **Position:** Cuối trang

## 3. Validation Rules

Không có form nhập liệu trên trang chủ. Không có validation rules.

## 4. User Interactions

### 4.1 Click nút 'ABOUT AWARDS' (B3.1)
- **Element:** B3.1_Button-IC About
- **Trigger:** Click
- **Expected Behavior:** Điều hướng đến trang 'ABOUT AWARDS'
- **State:** Hover: hiển thị nổi bật (giống B3.1 hover state)

### 4.2 Click nút 'ABOUT KUDOS' (B3.2)
- **Element:** B3.2_Button-IC Kudos
- **Trigger:** Click
- **Expected Behavior:** Điều hướng đến trang 'SUN* KUDOS'
- **State:** Normal: hiển thị viền. Hover: hiển thị giống B3.1

### 4.3 Click Award card (C2.x)
- **Element:** C2.1-C2.6 (hình ảnh, tiêu đề, hoặc 'Chi tiết')
- **Trigger:** Click
- **Expected Behavior:** Mở trang 'Awards Information' kèm hashtag slug của hạng mục, trình duyệt tự động cuộn tới vị trí chi tiết
- **Hover:** Nâng nhẹ và viền/ánh sáng nổi bật

### 4.4 Header Logo click (A1.1)
- **Element:** A1.1_Logo
- **Trigger:** Click
- **Expected Behavior:** Về trang chủ (đầu trang About SAA 2025)

### 4.5 Header nav links (A1.2, A1.3, A1.5)
- **Element:** A1.2 (About SAA 2025), A1.3 (Awards Information), A1.5 (Sun* Kudos)
- **Trigger:** Click
- **Expected Behavior:** Điều hướng đến trang tương ứng
- **State:** Selected: màu vàng/underline, click khi đang selected → scroll lên đầu trang. Hover: highlight. Normal: text thông thường.

### 4.6 Click Notification (A1.6)
- **Element:** A1.6_Notification
- **Trigger:** Click
- **Expected Behavior:** Mở panel thông báo
- **State:** Badge đỏ khi có thông báo chưa đọc

### 4.7 Click Language selector (A1.7)
- **Element:** A1.7_Language
- **Trigger:** Click
- **Expected Behavior:** Mở menu chọn ngôn ngữ, đổi giao diện sang ngôn ngữ được chọn (VN/EN)

### 4.8 Click Account icon (A1.8)
- **Element:** A1.8_Account
- **Trigger:** Click
- **Expected Behavior:** Mở menu tài khoản (Profile/Sign out/Admin Dashboard cho role admin)

### 4.9 Countdown auto-update (B1.3)
- **Element:** B1.3_Countdown
- **Trigger:** Tự động (theo phút)
- **Expected Behavior:** Giảm dần thời gian, luôn hiển thị 2 chữ số
- **Khi về 0:** Ẩn label 'Coming soon', giữ nguyên trạng thái 00

### 4.10 Click 'Chi tiết' Sun* Kudos (D2.1)
- **Element:** D2.1_Button-IC
- **Trigger:** Click
- **Expected Behavior:** Mở tab 'Sun* Kudos'

### 4.11 Click Widget Button (6)
- **Element:** 6_Widget Button
- **Trigger:** Click
- **Expected Behavior:** Mở menu các option hành động nhanh

### 4.12 Footer links (7.1-7.5)
- **Element:** Footer logo, 'About SAA 2025', 'Awards Information', 'Sun* Kudos', 'Tiêu chuẩn chung'
- **Trigger:** Click
- **Expected Behavior:** Điều hướng tương tự header links. Logo về đầu trang chủ.

## 5. Security Considerations
- Trang chủ yêu cầu đăng nhập (authenticated users only)
- Người dùng chưa đăng nhập truy cập trang chủ sẽ bị redirect về trang Login
- Menu Account hiển thị 'Admin Dashboard' chỉ cho role admin
