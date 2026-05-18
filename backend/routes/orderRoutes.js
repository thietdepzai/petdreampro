/**
 * ============================================
 * ROUTES ĐƠN HÀNG (Order Routes)
 * ============================================
 * POST /api/orders     → Tạo đơn hàng mới (cần đăng nhập)
 * GET  /api/orders/my  → Xem lịch sử đơn hàng (cần đăng nhập)
 */

const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders } = require('../controllers/orderController');
const verifyToken = require('../middleware/auth');

// Tất cả routes đơn hàng đều yêu cầu đăng nhập
router.use(verifyToken);

// Tạo đơn hàng mới
router.post('/', createOrder);

// Xem lịch sử đơn hàng của tôi
router.get('/my', getMyOrders);

module.exports = router;
