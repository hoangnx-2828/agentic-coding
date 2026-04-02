# Hệ thống giải - Specification

## 1. Screen Overview
- **Screen Name:** Hệ thống giải
- **Purpose:** Hiển thị toàn bộ hệ thống giải thưởng SAA 2025, bao gồm banner chính, danh mục điều hướng giải thưởng, thẻ thông tin từng giải, và khối quảng bá Sun* Kudos.
- **User Access:** Người dùng đã đăng nhập vào hệ thống SAA (trang con của SAA 2025)
- **Navigation:** Truy cập từ Homepage SAA hoặc URL trực tiếp

## 2. UI Elements

### 2.1 Keyvisual (Banner chính)
- **Type:** hero_banner
- **Label:** ROOT FURTHER / Sun* Annual Award 2025
- **Description:** Banner chính hiển thị artwork và tiêu đề chiến dịch. Hiển thị ảnh nền 1200x871px (cover, crop trung tâm), tiêu đề 'ROOT FURTHER', phụ đề 'Sun* Annual Award 2025', logo và icon góc trên. Trang trí, không có hành vi click. Responsive: scale để cover và crop trung tâm. Accessibility: alt 'Keyvisual Sun* Annual Award 2025'.
- **Placeholder:** N/A
- **Default Value:** N/A
- **Position:** Top section

### 2.2 Title hệ thống giải thưởng
- **Type:** label
- **Label:** 'Sun* annual awards 2025' (text phụ, nhỏ, nhạt) + 'Hệ thống giải thưởng SAA 2025' (tiêu đề chính, lớn, vàng)
- **Description:** Tiêu đề phần giới thiệu hệ thống giải thưởng SAA 2025. Tĩnh, không interactive.
- **Placeholder:** N/A
- **Default Value:** N/A
- **Position:** Below Keyvisual

### 2.3 Menu list (Danh mục giải thưởng - bên trái)
- **Type:** navigation
- **Label:** Danh mục giải thưởng
- **Description:** Danh sách 6 mục điều hướng: 'Top Talent', 'Top Project', 'Top Project Leader', 'Best Manager', 'Signature 2025 - Creator', 'MVP'. Indicator: màu vàng + underline cho mục đang chọn. Click: chuyển nội dung tới mục tương ứng. Hover: highlight mục.
- **Placeholder:** N/A
- **Default Value:** N/A
- **Position:** Left column

#### 2.3.1 C.1 - Top Talent
- **Type:** navigation_item
- **Description:** Hiển thị mục điều hướng 'Top Talent'. Có icon đầu text. Click: Chuyển tới phần 'Top Talent' và đặt trạng thái active. Hover: highlight mục.

#### 2.3.2 C.2 - Top Project
- **Type:** navigation_item
- **Description:** Hiển thị mục điều hướng 'Top Project'. Click: Chuyển tới phần 'Top Project' và đặt trạng thái active. Hover: highlight mục.

#### 2.3.3 C.3 - Top Project Leader
- **Type:** navigation_item
- **Description:** Hiển thị mục điều hướng 'Top Project Leader'. Click: Chuyển tới phần 'Top Project Leader' và đặt trạng thái active. Hover: highlight mục.

#### 2.3.4 C.4 - Best Manager
- **Type:** navigation_item
- **Description:** Hiển thị mục điều hướng 'Best Manager'. Click: Chuyển tới phần 'Best Manager' và đặt trạng thái active. Hover: highlight mục.

#### 2.3.5 C.5 - Signature 2025 - Creator
- **Type:** navigation_item
- **Description:** Hiển thị mục điều hướng 'Signature 2025 - Creator'. Click: Chuyển tới phần 'Signature 2025 - Creator' và đặt trạng thái active. Hover: highlight mục.

#### 2.3.6 C.6 - MVP
- **Type:** navigation_item
- **Description:** Thẻ 'MVP' hiển thị thông tin giải thưởng. Hiển thị: Hình khung ảnh/biểu tượng, Tiêu đề 'MVP (Most Valuable Person)', Mô tả tóm tắt, Số lượng '01', Giá trị '15.000.000 VNĐ'. Chỉ hiển thị thông tin.

### 2.4 Thẻ giải thưởng (Award Cards)
- **Type:** info_block (collection)
- **Label:** Hệ thống giải thưởng SAA2025
- **Description:** Mục liệt kê toàn bộ hạng mục giải SAA 2025, mỗi hạng mục hiển thị dưới dạng thẻ thông tin gồm: ảnh/icon, tiêu đề, mô tả, 'Số lượng giải thưởng', 'Giá trị giải thưởng'. Hiển thị tĩnh, không có input.
- **Position:** Right/main content area

#### 2.4.1 D.1 - Top Talent
- **Type:** info_block
- **Description:** Hình khung ảnh/biểu tượng (336x336px), Tiêu đề 'Top Talent', Mô tả tiêu chí và ý nghĩa, Số lượng giải thưởng: '10' 'Đơn vị', Giá trị giải thưởng: '7.000.000 VNĐ' cho mỗi giải. Chỉ hiển thị thông tin. Các item D.2–D.6 có thiết kế tương tự.

#### 2.4.2 D.2 - Top Project
- **Type:** info_block
- **Description:** Hình khung ảnh/biểu tượng, Tiêu đề 'Top Project', Mô tả tiêu chí và ý nghĩa, Số lượng: '02' ('Tập thể'), Giá trị: '15.000.000 VNĐ' mỗi giải. Chỉ hiển thị thông tin.

#### 2.4.3 D.3 - Top Project Leader
- **Type:** info_block
- **Description:** Hình khung ảnh/biểu tượng, Tiêu đề 'Top Project Leader', Số lượng: '03' (Cá nhân), Giá trị: '7.000.000 VNĐ'. Chỉ hiển thị thông tin.

#### 2.4.4 D.4 - Best Manager
- **Type:** info_block
- **Description:** Hình khung ảnh/biểu tượng, Tiêu đề 'Best Manager', Mô tả mục đích và tiêu chí giải, Số lượng giải thưởng: '01' (Cá nhân), Giá trị giải thưởng: '10.000.000 VNĐ'. Chỉ hiển thị thông tin.

#### 2.4.5 D.5 - Signature 2025 - Creator
- **Type:** info_block
- **Description:** Hình khung ảnh/biểu tượng, Tiêu đề 'Signature 2025 - Creator', Mô tả tóm tắt, Số lượng: '01', Giá trị: '5.000.000 VNĐ' (cá nhân), '8.000.000 VNĐ' (tập thể). Chỉ hiển thị thông tin.

#### 2.4.6 D.6 - MVP
- **Type:** info_block
- **Description:** Hình khung ảnh/biểu tượng, Tiêu đề 'MVP (Most Valuable Person)', Mô tả tóm tắt, Số lượng: '01', Giá trị: '15.000.000 VNĐ'. Chỉ hiển thị thông tin.

### 2.5 Sun* Kudos Block
- **Type:** info_block
- **Label:** Sun* Kudos - Phong trào ghi nhận
- **Description:** Khối quảng bá 'Sun* Kudos' với tiêu đề 'Phong trào ghi nhận', title 'Sun* Kudos', đoạn mô tả tóm tắt, logo/ảnh minh hoạ bên phải, nút 'Chi tiết' (CTA). Click 'Chi tiết': Điều hướng tới trang Sun* Kudos. Hover nút: Hiệu ứng nổi nhẹ.
- **Placeholder:** N/A
- **Default Value:** N/A
- **Position:** Below award cards

### 2.6 Nút 'Chi tiết' (Button)
- **Type:** text_link (button)
- **Label:** Chi tiết
- **Description:** Nút 'Chi tiết' mở thông tin chi tiết của tab 'Sun* Kudos'. Click: Mở ra tab 'Sun* Kudos'.
- **Placeholder:** N/A
- **Default Value:** N/A
- **Position:** Inside Sun* Kudos block

## 3. Validation Rules

Trang này là trang hiển thị thông tin (read-only), không có form input hoặc validation rules.

## 4. User Interactions

### 4.1 Click Menu Item (C.1–C.6)
- **Element:** Menu list items (C.1 Top Talent, C.2 Top Project, C.3 Top Project Leader, C.4 Best Manager, C.5 Signature 2025 - Creator, C.6 MVP)
- **Trigger:** Click
- **Expected Behavior:** Cuộn (scroll) tới thẻ giải thưởng tương ứng (D.1–D.6) và đặt trạng thái active (indicator màu vàng + underline) cho mục được chọn.
- **Success State:** Thẻ giải thưởng tương ứng hiển thị trong viewport, mục menu được highlight active.
- **Error Handling:** N/A

### 4.2 Hover Menu Item (C.1–C.6)
- **Element:** Menu list items
- **Trigger:** Hover
- **Expected Behavior:** Highlight mục đang hover.
- **Success State:** Mục menu được highlight khi hover.
- **Error Handling:** N/A

### 4.3 Click Nút 'Chi tiết'
- **Element:** Nút 'Chi tiết' (D2.1)
- **Trigger:** Click
- **Expected Behavior:** Điều hướng tới trang Sun* Kudos.
- **Success State:** Trang Sun* Kudos được mở.
- **Error Handling:** N/A

### 4.4 Hover Nút 'Chi tiết'
- **Element:** Nút 'Chi tiết' (D2.1)
- **Trigger:** Hover
- **Expected Behavior:** Hiệu ứng nổi nhẹ (hover effect).
- **Success State:** Nút hiển thị hiệu ứng hover.
- **Error Handling:** N/A

## 5. Security Considerations
- Trang hiển thị thông tin công khai về giải thưởng SAA 2025.
- Yêu cầu đăng nhập để truy cập (thuộc hệ thống SAA).
- Không có dữ liệu nhạy cảm hoặc form nhập liệu.
