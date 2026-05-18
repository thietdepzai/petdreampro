/**
 * ============================================
 * MIDDLEWARE XÁC THỰC JWT
 * ============================================
 * Kiểm tra token trong header Authorization.
 * Nếu hợp lệ → gắn thông tin user vào req.user
 * Nếu không → trả về lỗi 401/403
 */

const jwt = require('jsonwebtoken');
require('dotenv').config();

const verifyToken = (req, res, next) => {
    // Lấy token từ header Authorization: "Bearer <token>"
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    // Nếu không có token → từ chối truy cập
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Bạn chưa đăng nhập. Vui lòng đăng nhập để tiếp tục.'
        });
    }

    try {
        // Giải mã token và gắn thông tin user vào request
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // { user_id, email, role }
        next(); // Cho phép đi tiếp
    } catch (error) {
        return res.status(403).json({
            success: false,
            message: 'Token không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại.'
        });
    }
};

module.exports = verifyToken;
