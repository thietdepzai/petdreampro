/**
 * ============================================
 * ROUTES XÁC THỰC (Auth Routes)
 * ============================================
 * POST /api/auth/register  → Đăng ký tài khoản
 * POST /api/auth/login     → Đăng nhập
 * GET  /api/auth/profile   → Xem thông tin cá nhân (cần đăng nhập)
 */

const express = require('express');
const router = express.Router();
const { register, login, getProfile } = require('../controllers/authController');
const verifyToken = require('../middleware/auth');

// Đăng ký tài khoản mới
router.post('/register', register);

// Đăng nhập
router.post('/login', login);

// Xem thông tin cá nhân (yêu cầu đăng nhập)
router.get('/profile', verifyToken, getProfile);

module.exports = router;
