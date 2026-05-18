-- ============================================
-- BẢNG: WISHLIST (Danh sách yêu thích)
-- ============================================
-- Lưu trữ sản phẩm yêu thích của người dùng.
-- Mỗi user chỉ thêm 1 lần cho mỗi pet (UNIQUE constraint).
-- ============================================

USE petdream_v2;

CREATE TABLE IF NOT EXISTS wishlist (
    wishlist_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL COMMENT 'Người dùng thích sản phẩm',
    pet_id INT NOT NULL COMMENT 'Thú cưng được yêu thích',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Thời điểm thêm vào yêu thích',
    
    -- Mỗi user chỉ thích 1 pet 1 lần
    UNIQUE KEY unique_user_pet (user_id, pet_id),
    
    -- Khoá ngoại
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (pet_id) REFERENCES pets(pet_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Hoàn thành!
SELECT '✅ Bảng wishlist đã được tạo thành công!' AS message;
