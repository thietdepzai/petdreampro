/**
 * ============================================
 * MIDDLEWARE PHÂN QUYỀN (Role-Based Access)
 * ============================================
 * Kiểm tra role của user sau khi đã xác thực JWT.
 * Sử dụng: đặt sau middleware verifyToken.
 *
 * Ví dụ:
 *   router.delete('/pets/:id', verifyToken, checkRole('admin'), deletePet);
 *   → Chỉ admin mới được xoá sản phẩm
 *
 *   router.post('/cart', verifyToken, checkRole('customer'), addToCart);
 *   → Chỉ customer mới được thêm giỏ hàng
 */

const checkRole = (...allowedRoles) => {
    return (req, res, next) => {
        // req.user đã được gắn bởi verifyToken middleware
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Bạn chưa đăng nhập.'
            });
        }

        // Kiểm tra role có nằm trong danh sách được phép không
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Bạn không có quyền thực hiện thao tác này. Yêu cầu quyền: ${allowedRoles.join(' hoặc ')}.`
            });
        }

        // Role hợp lệ → cho đi tiếp
        next();
    };
};

module.exports = checkRole;
