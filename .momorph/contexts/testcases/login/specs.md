# Login - Specification

## 1. Screen Overview
- **Screen Name:** Login
- **Purpose:** Trang đăng nhập cho hệ thống Sun Annual Awards (SAA) 2025, cho phép người dùng xác thực qua tài khoản Google
- **User Access:** Tất cả người dùng (chưa đăng nhập) có thể truy cập
- **Navigation:** Truy cập trực tiếp qua URL hoặc redirect từ các trang yêu cầu xác thực

## 2. UI Elements

### 2.1 A_Header
- **Type:** Navigation bar
- **Label:** Header
- **Description:** Thanh đầu trang chứa logo và chọn ngôn ngữ ở đầu giao diện
- **Position:** Trên cùng của trang

### 2.2 A.1_Logo
- **Type:** Logo/Image
- **Label:** Sun Annual Awards 2025
- **Description:** Logo 'Sun Annual Awards 2025' ở góc trên trái. Không tương tác.
- **Position:** Góc trên trái (trong Header)

### 2.3 A.2_Language
- **Type:** Toggle button
- **Label:** VN (với icon cờ và chevron mũi tên xuống)
- **Description:** Nút chọn ngôn ngữ hiển thị ngôn ngữ hiện tại 'VN' và mở menu lựa chọn
- **Placeholder:** N/A
- **Default Value:** VN
- **Position:** Góc trên phải (trong Header)

### 2.4 B_Bìa (Hero Section)
- **Type:** Hero banner
- **Label:** Hero bìa / Màn hình đăng nhập
- **Description:** Hero bìa giới thiệu SAA 2025 với nút đăng nhập
- **Position:** Khu vực chính giữa trang

### 2.5 B.1_Key Visual
- **Type:** Hero banner background
- **Label:** Hình ảnh chủ đạo (Key Visual)
- **Description:** Background họa tiết và tiêu đề 'ROOT FURTHER'
- **Position:** Nền của Hero section

### 2.6 B.2_Content
- **Type:** Text/Info block
- **Label:** Nội dung giới thiệu
- **Description:** Mô tả ngắn kêu gọi người dùng đăng nhập để khám phá SAA 2025
  - Dòng 1: 'Bắt đầu hành trình của bạn cùng SAA 2025.'
  - Dòng 2: 'Đăng nhập để khám phá!'
- **Position:** Trong Hero section, phía trên nút Login

### 2.7 B.3_Login (Nút Đăng nhập)
- **Type:** Button (icon_text)
- **Label:** LOGIN With Google (có Google icon)
- **Description:** Nút dùng để đăng nhập bằng tài khoản Google
- **Placeholder:** N/A
- **Default Value:** N/A
- **Position:** Trong Hero section, phía dưới nội dung giới thiệu

### 2.8 D_Footer
- **Type:** Label/Footer
- **Label:** Footer
- **Description:** Hiển thị bản quyền 'Bản quyền thuộc về Sun* © 2025'. Không tương tác, luôn cố định ở cuối trang.
- **Position:** Cuối trang

## 3. Validation Rules

Không có validation rules cho các trường nhập liệu trên trang này (đăng nhập qua Google OAuth, không có form nhập liệu trực tiếp).

## 4. User Interactions

### 4.1 Click nút "LOGIN With Google" (B.3)
- **Element:** B.3_Login
- **Trigger:** Click
- **Expected Behavior:** Mở luồng xác thực Google và trả về thông tin người dùng
- **Success State:** Người dùng được xác thực và chuyển đến trang chính
- **Error Handling:** N/A (xử lý bởi Google OAuth)

### 4.2 Hover nút "LOGIN With Google" (B.3)
- **Element:** B.3_Login (B_Bìa description)
- **Trigger:** Hover
- **Expected Behavior:** Hiệu ứng nâng nhẹ / shadow

### 4.3 State nút "LOGIN With Google" - Processing (B.3)
- **Element:** B.3_Login
- **Trigger:** Khi đang xử lý đăng nhập
- **Expected Behavior:** Nút disabled và hiển thị biểu tượng tải
- **State:** Disabled khi đang xử lý, hiển thị mờ và không phản hồi click

### 4.4 Click Language Selector (A.2)
- **Element:** A.2_Language
- **Trigger:** Click
- **Expected Behavior:** Mở dropdown để chọn ngôn ngữ (linked to Dropdown-ngôn ngữ frame)

### 4.5 Hover Language Selector (A.2)
- **Element:** A.2_Language
- **Trigger:** Hover
- **Expected Behavior:** Hiệu ứng highlight và đổi cursor

## 5. Security Considerations
- Trang Login có thể truy cập bởi người dùng chưa đăng nhập
- Người dùng đã đăng nhập không cần truy cập trang Login (có thể redirect)
- Xác thực qua Google OAuth, không xử lý credentials trực tiếp
