/**
 * ============================================
 * CONTROLLER XÁC THỰC (Auth)
 * ============================================
 * Xử lý logic đăng ký và đăng nhập người dùng.
 * Mật khẩu được mã hoá bằng bcrypt trước khi lưu.
 * Đăng nhập thành công trả về JWT token.
 */

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
require('dotenv').config();

// =====================
// ĐĂNG KÝ TÀI KHOẢN
// =====================
const register = async (req, res) => {
    try {
        const { full_name, email, password, phone, address } = req.body;

        // Kiểm tra dữ liệu đầu vào
        if (!full_name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập đầy đủ: Họ tên, Email, Mật khẩu.'
            });
        }

        // Kiểm tra email đã tồn tại chưa
        const [existingUsers] = await pool.query(
            'SELECT user_id FROM users WHERE email = ?',
            [email]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'Email này đã được đăng ký. Vui lòng sử dụng email khác.'
            });
        }

        // Mã hoá mật khẩu bằng bcrypt (10 rounds)
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Lưu user vào database
        const [result] = await pool.query(
            'INSERT INTO users (full_name, email, password, phone, address) VALUES (?, ?, ?, ?, ?)',
            [full_name, email, hashedPassword, phone || null, address || null]
        );

        res.status(201).json({
            success: true,
            message: 'Đăng ký thành công! Bạn có thể đăng nhập ngay.',
            data: {
                user_id: result.insertId,
                full_name,
                email
            }
        });

    } catch (error) {
        console.error('❌ Lỗi đăng ký:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ. Vui lòng thử lại sau.'
        });
    }
};

// =====================
// ĐĂNG NHẬP
// =====================
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Kiểm tra dữ liệu đầu vào
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập Email và Mật khẩu.'
            });
        }

        // Tìm user theo email
        const [users] = await pool.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Email hoặc mật khẩu không chính xác.'
            });
        }

        const user = users[0];

        // So sánh mật khẩu
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Email hoặc mật khẩu không chính xác.'
            });
        }

        // Tạo JWT token
        const token = jwt.sign(
            {
                user_id: user.user_id,
                email: user.email,
                full_name: user.full_name,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );

        res.json({
            success: true,
            message: 'Đăng nhập thành công!',
            data: {
                user_id: user.user_id,
                full_name: user.full_name,
                email: user.email,
                role: user.role,
                token
            }
        });

    } catch (error) {
        console.error('❌ Lỗi đăng nhập:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ. Vui lòng thử lại sau.'
        });
    }
};

// =====================
// LẤY THÔNG TIN USER (đã đăng nhập)
// =====================
const getProfile = async (req, res) => {
    try {
        const [users] = await pool.query(
            'SELECT user_id, full_name, email, phone, address, role, created_at FROM users WHERE user_id = ?',
            [req.user.user_id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin người dùng.'
            });
        }

        res.json({
            success: true,
            data: users[0]
        });

    } catch (error) {
        console.error('❌ Lỗi lấy profile:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ.'
        });
    }
};

module.exports = { register, login, getProfile };
