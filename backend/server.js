/**
 * ============================================
 * PETDREAM - MAIN SERVER
 * ============================================
 * File khởi động chính cho Backend.
 * Cấu hình Express, CORS, Routes và khởi chạy server.
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Khởi tạo Express app
const app = express();
const PORT = process.env.PORT || 5000;

// ============================================
// MIDDLEWARE
// ============================================

// Cho phép Frontend gọi API (Cross-Origin)
app.use(cors({
    origin: 'http://localhost:3000', // Địa chỉ Frontend React
    credentials: true
}));

// Parse JSON body
app.use(express.json());

// Parse URL-encoded body
app.use(express.urlencoded({ extended: true }));

// Phục vụ file ảnh đã upload
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ============================================
// ROUTES (Định tuyến API)
// ============================================

// Route xác thực: đăng ký, đăng nhập
app.use('/api/auth', require('./routes/authRoutes'));

// Route thú cưng: danh sách, tìm kiếm, chi tiết
app.use('/api/pets', require('./routes/petRoutes'));

// Route giỏ hàng: thêm, xem, xoá giỏ hàng
app.use('/api/cart', require('./routes/cartRoutes'));

// Route đơn hàng: tạo đơn, xem lịch sử
app.use('/api/orders', require('./routes/orderRoutes'));

// Route quản trị: thống kê, quản lý đơn hàng
app.use('/api/admin', require('./routes/adminRoutes'));

// Route yêu thích: thêm/xoá, danh sách wishlist
app.use('/api/wishlist', require('./routes/wishlistRoutes'));

// ============================================
// ROUTE MẶC ĐỊNH (Kiểm tra server hoạt động)
// ============================================
app.get('/', (req, res) => {
    res.json({
        message: '🐾 PetDream API Server đang hoạt động!',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth (register, login, profile)',
            pets: '/api/pets (list, categories, detail)',
            orders: '/api/orders (create, history)'
        }
    });
});

// ============================================
// XỬ LÝ ROUTE KHÔNG TỒN TẠI (404)
// ============================================
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Không tìm thấy endpoint: ${req.method} ${req.originalUrl}`
    });
});

// ============================================
// XỬ LÝ LỖI TOÀN CỤC
// ============================================
app.use((err, req, res, next) => {
    console.error('❌ Lỗi server:', err.stack);
    res.status(500).json({
        success: false,
        message: 'Đã xảy ra lỗi máy chủ nội bộ.'
    });
});

// ============================================
// KHỞI CHẠY SERVER
// ============================================
app.listen(PORT, () => {
    console.log('============================================');
    console.log(`🐾 PetDream API Server`);
    console.log(`📡 Đang chạy tại: http://localhost:${PORT}`);
    console.log(`📦 Database: ${process.env.DB_NAME}`);
    console.log('============================================');
});
