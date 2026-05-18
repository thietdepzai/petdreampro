/**
 * ============================================
 * ROUTES GIỎ HÀNG (Cart Routes)
 * ============================================
 * POST   /api/cart       → Thêm thú cưng vào giỏ hàng
 * GET    /api/cart       → Xem giỏ hàng của tôi
 * DELETE /api/cart/:id   → Xoá 1 item khỏi giỏ hàng
 * DELETE /api/cart       → Xoá toàn bộ giỏ hàng
 *
 * Tất cả routes yêu cầu đăng nhập (JWT).
 */

const express = require('express');
const router = express.Router();
const { addToCart, getMyCart, removeFromCart, clearCart } = require('../controllers/cartController');
const verifyToken = require('../middleware/auth');

// Bảo vệ tất cả routes giỏ hàng bằng JWT
router.use(verifyToken);

// Thêm thú cưng vào giỏ hàng
router.post('/', addToCart);

// Xem giỏ hàng của tôi
router.get('/', getMyCart);

// Xoá 1 item khỏi giỏ hàng
router.delete('/:cartId', removeFromCart);

// Xoá toàn bộ giỏ hàng
router.delete('/', clearCart);

module.exports = router;
