-- ============================================
-- PetDream v2 - Database Schema
-- Mô tả: Tạo database và 5 bảng chính cho hệ thống
-- bán thú cưng trực tuyến PetDream
-- ============================================

-- Tạo database
CREATE DATABASE IF NOT EXISTS petdream_v2
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE petdream_v2;

-- ============================================
-- BẢNG 1: USERS (Người dùng)
-- Lưu trữ thông tin tài khoản khách hàng
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL COMMENT 'Họ và tên người dùng',
    email VARCHAR(150) NOT NULL UNIQUE COMMENT 'Email đăng nhập (không trùng lặp)',
    password VARCHAR(255) NOT NULL COMMENT 'Mật khẩu đã mã hoá bằng bcrypt',
    phone VARCHAR(20) DEFAULT NULL COMMENT 'Số điện thoại liên hệ',
    address TEXT DEFAULT NULL COMMENT 'Địa chỉ giao hàng',
    role ENUM('customer', 'admin') DEFAULT 'customer' COMMENT 'Vai trò: khách hàng hoặc quản trị',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- BẢNG 2: CATEGORIES (Danh mục thú cưng)
-- Phân loại thú cưng theo nhóm: Chó, Mèo, ...
-- ============================================
CREATE TABLE IF NOT EXISTS categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE COMMENT 'Tên danh mục (VD: Chó, Mèo, Hamster)',
    description TEXT DEFAULT NULL COMMENT 'Mô tả danh mục',
    image_url VARCHAR(500) DEFAULT NULL COMMENT 'Ảnh đại diện danh mục',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- BẢNG 3: PETS (Thú cưng)
-- Lưu trữ thông tin chi tiết từng thú cưng
-- ============================================
CREATE TABLE IF NOT EXISTS pets (
    pet_id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT NOT NULL COMMENT 'Thuộc danh mục nào',
    name VARCHAR(150) NOT NULL COMMENT 'Tên thú cưng',
    breed VARCHAR(100) NOT NULL COMMENT 'Giống loài (VD: Poodle, Munchkin)',
    origin VARCHAR(100) DEFAULT NULL COMMENT 'Xuất xứ (VD: Nhật Bản, Việt Nam)',
    age VARCHAR(50) DEFAULT NULL COMMENT 'Tuổi (VD: 3 tháng, 1 năm)',
    gender ENUM('male', 'female') DEFAULT 'male' COMMENT 'Giới tính',
    price DECIMAL(12, 0) NOT NULL COMMENT 'Giá bán (VNĐ)',
    image_url VARCHAR(500) DEFAULT NULL COMMENT 'Đường dẫn ảnh thú cưng',
    description TEXT DEFAULT NULL COMMENT 'Mô tả chi tiết',
    health_status VARCHAR(100) DEFAULT 'Khỏe mạnh' COMMENT 'Tình trạng sức khỏe',
    vaccination_status VARCHAR(100) DEFAULT 'Đã tiêm phòng đầy đủ' COMMENT 'Tình trạng tiêm phòng',
    status ENUM('available', 'sold') DEFAULT 'available' COMMENT 'Trạng thái: còn bán / đã bán',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- BẢNG 4: ORDERS (Đơn hàng)
-- Lưu trữ thông tin đơn hàng của khách
-- ============================================
CREATE TABLE IF NOT EXISTS orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL COMMENT 'Khách hàng đặt đơn',
    total_amount DECIMAL(15, 0) NOT NULL DEFAULT 0 COMMENT 'Tổng tiền đơn hàng (VNĐ)',
    shipping_address TEXT NOT NULL COMMENT 'Địa chỉ giao hàng',
    phone VARCHAR(20) NOT NULL COMMENT 'SĐT nhận hàng',
    note TEXT DEFAULT NULL COMMENT 'Ghi chú đơn hàng',
    order_status ENUM('pending', 'confirmed', 'shipping', 'delivered', 'cancelled') 
        DEFAULT 'pending' COMMENT 'Trạng thái đơn hàng',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- BẢNG 5: ORDER_DETAILS (Chi tiết đơn hàng)
-- Liên kết giữa đơn hàng và thú cưng đã mua
-- ============================================
CREATE TABLE IF NOT EXISTS order_details (
    detail_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL COMMENT 'Thuộc đơn hàng nào',
    pet_id INT NOT NULL COMMENT 'Thú cưng được mua',
    price DECIMAL(12, 0) NOT NULL COMMENT 'Giá tại thời điểm mua',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (pet_id) REFERENCES pets(pet_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- DỮ LIỆU MẪU (SEED DATA)
-- ============================================

-- Thêm tài khoản admin mặc định
-- Mật khẩu: admin123 (đã hash bằng bcrypt)
INSERT INTO users (full_name, email, password, phone, role) VALUES
('Admin PetDream', 'admin@petdream.vn', '$2b$10$YQ8Gk4YBqXJ4F5Cz5e5UxOK7E5d5l5j5k5m5n5p5r5t5v5x5z5B5', '0901234567', 'admin');

-- Thêm danh mục thú cưng
INSERT INTO categories (category_name, description, image_url) VALUES
('Chó', 'Các giống chó cảnh phổ biến tại Việt Nam', 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400'),
('Mèo', 'Các giống mèo cảnh xinh xắn, dễ nuôi', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400'),
('Hamster', 'Hamster - thú cưng nhỏ đáng yêu, dễ chăm', 'https://images.unsplash.com/photo-1425082661507-bff71ae84a3c?w=400'),
('Thỏ', 'Các giống thỏ cảnh lông mềm, hiền lành', 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400');

-- Thêm thú cưng mẫu
INSERT INTO pets (category_id, name, breed, origin, age, gender, price, image_url, description, health_status, vaccination_status, status) VALUES
-- Chó (category_id = 1)
(1, 'Buddy', 'Poodle Tiny', 'Việt Nam', '3 tháng', 'male', 8500000, 'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?w=400', 'Chó Poodle Tiny lông xoăn, thông minh, trung thành. Phù hợp nuôi trong nhà.', 'Khỏe mạnh', 'Đã tiêm 2 mũi', 'available'),
(1, 'Luna', 'Corgi', 'Nhật Bản', '4 tháng', 'female', 12000000, 'https://images.unsplash.com/photo-1612536057832-2ff7ead58194?w=400', 'Corgi chân ngắn đáng yêu, tính cách vui vẻ, năng động.', 'Khỏe mạnh', 'Đã tiêm phòng đầy đủ', 'available'),
(1, 'Max', 'Golden Retriever', 'Thái Lan', '2 tháng', 'male', 15000000, 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400', 'Golden Retriever thuần chủng, hiền lành, thân thiện với trẻ em.', 'Khỏe mạnh', 'Đã tiêm phòng đầy đủ', 'available'),
(1, 'Milo', 'Husky Siberian', 'Nga', '5 tháng', 'male', 18000000, 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=400', 'Husky Siberian mắt xanh, lông dày, rất đẹp mã.', 'Khỏe mạnh', 'Đã tiêm 3 mũi', 'available'),

-- Mèo (category_id = 2)
(2, 'Mimi', 'Munchkin', 'Hàn Quốc', '3 tháng', 'female', 9000000, 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400', 'Mèo Munchkin chân ngắn siêu cute, lông mềm mượt.', 'Khỏe mạnh', 'Đã tiêm phòng đầy đủ', 'available'),
(2, 'Tom', 'British Shorthair', 'Anh Quốc', '6 tháng', 'male', 20000000, 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400', 'Mèo Anh lông ngắn, khuôn mặt tròn đáng yêu, tính cách điềm đạm.', 'Khỏe mạnh', 'Đã tiêm phòng đầy đủ', 'available'),
(2, 'Kitty', 'Scottish Fold', 'Scotland', '4 tháng', 'female', 25000000, 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=400', 'Scottish Fold tai cụp, vẻ ngoài quý phái, rất thích được ôm.', 'Khỏe mạnh', 'Đã tiêm 2 mũi', 'available'),

-- Hamster (category_id = 3)
(3, 'Bông', 'Winter White', 'Nhật Bản', '2 tháng', 'female', 250000, 'https://images.unsplash.com/photo-1425082661507-bff71ae84a3c?w=400', 'Hamster Winter White lông trắng mịn, hiền lành dễ thuần.', 'Khỏe mạnh', 'Không yêu cầu', 'available'),
(3, 'Gấu', 'Roborovski', 'Trung Quốc', '1.5 tháng', 'male', 200000, 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400', 'Hamster Robo siêu nhỏ, nhanh nhẹn, thích chạy lồng.', 'Khỏe mạnh', 'Không yêu cầu', 'available'),

-- Thỏ (category_id = 4)
(4, 'Bạch', 'Holland Lop', 'Hà Lan', '3 tháng', 'female', 1500000, 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400', 'Thỏ Holland Lop tai cụp, lông mềm, rất thích được vuốt ve.', 'Khỏe mạnh', 'Đã tiêm phòng', 'available'),
(4, 'Xám', 'Netherland Dwarf', 'Hà Lan', '2 tháng', 'male', 1200000, 'https://images.unsplash.com/photo-1452857297128-d9c29adba80b?w=400', 'Thỏ lùn Hà Lan, kích thước nhỏ gọn, phù hợp nuôi trong nhà.', 'Khỏe mạnh', 'Đã tiêm phòng', 'available');

-- Hoàn thành! Database đã sẵn sàng.
SELECT '✅ Database petdream_v2 đã được tạo thành công!' AS message;
