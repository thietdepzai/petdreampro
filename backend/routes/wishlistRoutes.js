/**
 * ============================================
 * ROUTES: WISHLIST (Danh sách yêu thích)
 * ============================================
 * POST   /api/wishlist      → Toggle thêm/xoá yêu thích
 * GET    /api/wishlist      → Lấy danh sách yêu thích (chi tiết)
 * GET    /api/wishlist/ids  → Lấy danh sách pet_id đã thích (dùng để check nhanh)
 *
 * Tất cả đều yêu cầu đăng nhập (verifyToken).
 */

const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/auth');
const { toggleWishlist, getWishlist, getWishlistIds } = require('../controllers/wishlistController');

// POST /api/wishlist → Toggle thêm/xoá
router.post('/', verifyToken, toggleWishlist);

// GET /api/wishlist → Lấy danh sách yêu thích đầy đủ
router.get('/', verifyToken, getWishlist);

// GET /api/wishlist/ids → Lấy danh sách pet_id (check nhanh)
router.get('/ids', verifyToken, getWishlistIds);

module.exports = router;
