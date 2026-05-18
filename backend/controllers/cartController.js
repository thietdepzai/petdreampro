/**
 * ============================================
 * CONTROLLER GIỎ HÀNG (Cart)
 * ============================================
 * Xử lý logic giỏ hàng:
 * - Thêm thú cưng vào giỏ
 * - Xem giỏ hàng của user
 * - Xoá 1 item khỏi giỏ
 * - Xoá toàn bộ giỏ hàng
 *
 * Chỉ cho phép buyer/customer thêm vào giỏ.
 * Admin KHÔNG được thêm giỏ hàng.
 */

const pool = require('../config/db');

// =====================
// THÊM VÀO GIỎ HÀNG
// =====================
const addToCart = async (req, res) => {
    try {
        const { pet_id } = req.body;
        const user_id = req.user.user_id;
        const role = req.user.role;

        // ⚠️ PHÂN QUYỀN: Chỉ customer được thêm giỏ hàng
        if (role === 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Admin không có quyền thêm vào giỏ hàng. Chỉ khách hàng (buyer) mới được phép.'
            });
        }

        // Kiểm tra dữ liệu đầu vào
        if (!pet_id) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp pet_id.'
            });
        }

        // Kiểm tra thú cưng tồn tại và còn bán
        const [pets] = await pool.query(
            `SELECT pet_id, name, price, status FROM pets WHERE pet_id = ?`,
            [pet_id]
        );

        if (pets.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thú cưng này.'
            });
        }

        if (pets[0].status !== 'available') {
            return res.status(400).json({
                success: false,
                message: 'Thú cưng này đã được bán, không thể thêm vào giỏ.'
            });
        }

        // Kiểm tra đã có trong giỏ chưa (tránh trùng lặp)
        const [existing] = await pool.query(
            'SELECT cart_id FROM cart WHERE user_id = ? AND pet_id = ?',
            [user_id, pet_id]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'Thú cưng này đã có trong giỏ hàng của bạn rồi.'
            });
        }

        // Thêm vào giỏ hàng
        const [result] = await pool.query(
            'INSERT INTO cart (user_id, pet_id) VALUES (?, ?)',
            [user_id, pet_id]
        );

        res.status(200).json({
            success: true,
            message: 'Đã thêm vào giỏ hàng thành công!',
            data: {
                cart_id: result.insertId,
                pet_id: pets[0].pet_id,
                pet_name: pets[0].name,
                price: pets[0].price
            }
        });

    } catch (error) {
        console.error('❌ Lỗi thêm giỏ hàng:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ. Vui lòng thử lại.'
        });
    }
};

// =====================
// XEM GIỎ HÀNG CỦA TÔI
// =====================
const getMyCart = async (req, res) => {
    try {
        const user_id = req.user.user_id;

        // Lấy giỏ hàng kèm thông tin thú cưng
        const [cartItems] = await pool.query(
            `SELECT c.cart_id, c.pet_id, c.created_at AS added_at,
                    p.name, p.breed, p.price, p.image_url, p.status,
                    cat.category_name
             FROM cart c
             JOIN pets p ON c.pet_id = p.pet_id
             JOIN categories cat ON p.category_id = cat.category_id
             WHERE c.user_id = ?
             ORDER BY c.created_at DESC`,
            [user_id]
        );

        // Tính tổng tiền giỏ hàng
        const totalAmount = cartItems.reduce((sum, item) => sum + Number(item.price), 0);

        res.json({
            success: true,
            data: cartItems,
            total_items: cartItems.length,
            total_amount: totalAmount
        });

    } catch (error) {
        console.error('❌ Lỗi lấy giỏ hàng:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ.'
        });
    }
};

// =====================
// XOÁ 1 ITEM KHỎI GIỎ HÀNG
// =====================
const removeFromCart = async (req, res) => {
    try {
        const { cartId } = req.params;
        const user_id = req.user.user_id;

        // Kiểm tra item có thuộc user này không (bảo mật)
        const [items] = await pool.query(
            'SELECT cart_id FROM cart WHERE cart_id = ? AND user_id = ?',
            [cartId, user_id]
        );

        if (items.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy item này trong giỏ hàng.'
            });
        }

        await pool.query('DELETE FROM cart WHERE cart_id = ?', [cartId]);

        res.json({
            success: true,
            message: 'Đã xoá khỏi giỏ hàng.'
        });

    } catch (error) {
        console.error('❌ Lỗi xoá item giỏ hàng:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ.'
        });
    }
};

// =====================
// XOÁ TOÀN BỘ GIỎ HÀNG
// =====================
const clearCart = async (req, res) => {
    try {
        const user_id = req.user.user_id;

        await pool.query('DELETE FROM cart WHERE user_id = ?', [user_id]);

        res.json({
            success: true,
            message: 'Đã xoá toàn bộ giỏ hàng.'
        });

    } catch (error) {
        console.error('❌ Lỗi xoá giỏ hàng:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ.'
        });
    }
};

module.exports = { addToCart, getMyCart, removeFromCart, clearCart };
