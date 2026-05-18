/**
 * ============================================
 * CONTROLLER: WISHLIST (Danh sách yêu thích)
 * ============================================
 * Xử lý logic yêu thích thú cưng:
 * - Toggle (Thêm/Xoá) yêu thích
 * - Lấy danh sách yêu thích của user
 * - Kiểm tra 1 pet có trong wishlist không
 *
 * Yêu cầu: User phải đăng nhập (có JWT token).
 */

const pool = require('../config/db');

// =====================
// TOGGLE WISHLIST (THÊM / XOÁ)
// POST /api/wishlist
// Body: { pet_id }
// =====================
const toggleWishlist = async (req, res) => {
    try {
        const { pet_id } = req.body;
        const user_id = req.user.user_id;

        // Validate đầu vào
        if (!pet_id) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp pet_id.'
            });
        }

        // Kiểm tra pet có tồn tại không
        const [pets] = await pool.query(
            'SELECT pet_id, name FROM pets WHERE pet_id = ?',
            [pet_id]
        );

        if (pets.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thú cưng này.'
            });
        }

        // Kiểm tra đã yêu thích chưa
        const [existing] = await pool.query(
            'SELECT wishlist_id FROM wishlist WHERE user_id = ? AND pet_id = ?',
            [user_id, pet_id]
        );

        if (existing.length > 0) {
            // ĐÃ CÓ → XOÁ (Bỏ yêu thích)
            await pool.query(
                'DELETE FROM wishlist WHERE user_id = ? AND pet_id = ?',
                [user_id, pet_id]
            );

            // Đếm số lượng còn lại
            const [countResult] = await pool.query(
                'SELECT COUNT(*) as total FROM wishlist WHERE user_id = ?',
                [user_id]
            );

            return res.json({
                success: true,
                action: 'removed',
                message: `Đã bỏ yêu thích "${pets[0].name}".`,
                data: {
                    pet_id,
                    is_favorite: false,
                    total_favorites: countResult[0].total
                }
            });
        } else {
            // CHƯA CÓ → THÊM (Yêu thích)
            await pool.query(
                'INSERT INTO wishlist (user_id, pet_id) VALUES (?, ?)',
                [user_id, pet_id]
            );

            // Đếm số lượng sau khi thêm
            const [countResult] = await pool.query(
                'SELECT COUNT(*) as total FROM wishlist WHERE user_id = ?',
                [user_id]
            );

            return res.json({
                success: true,
                action: 'added',
                message: `Đã thêm "${pets[0].name}" vào danh sách yêu thích!`,
                data: {
                    pet_id,
                    is_favorite: true,
                    total_favorites: countResult[0].total
                }
            });
        }

    } catch (error) {
        console.error('❌ Lỗi toggle wishlist:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ.'
        });
    }
};

// =====================
// LẤY DANH SÁCH YÊU THÍCH CỦA USER
// GET /api/wishlist
// =====================
const getWishlist = async (req, res) => {
    try {
        const user_id = req.user.user_id;

        // Lấy wishlist kèm thông tin chi tiết thú cưng
        const [wishlistItems] = await pool.query(
            `SELECT w.wishlist_id, w.pet_id, w.created_at AS favorited_at,
                    p.name, p.breed, p.origin, p.age, p.gender,
                    p.price, p.image_url, p.description,
                    p.health_status, p.vaccination_status, p.status,
                    c.category_name
             FROM wishlist w
             JOIN pets p ON w.pet_id = p.pet_id
             JOIN categories c ON p.category_id = c.category_id
             WHERE w.user_id = ?
             ORDER BY w.created_at DESC`,
            [user_id]
        );

        res.json({
            success: true,
            data: wishlistItems,
            total: wishlistItems.length
        });

    } catch (error) {
        console.error('❌ Lỗi lấy wishlist:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ.'
        });
    }
};

// =====================
// LẤY DANH SÁCH PET_ID ĐÃ YÊU THÍCH (dùng để check nhanh trên Frontend)
// GET /api/wishlist/ids
// =====================
const getWishlistIds = async (req, res) => {
    try {
        const user_id = req.user.user_id;

        const [rows] = await pool.query(
            'SELECT pet_id FROM wishlist WHERE user_id = ?',
            [user_id]
        );

        const petIds = rows.map(row => row.pet_id);

        res.json({
            success: true,
            data: petIds,
            total: petIds.length
        });

    } catch (error) {
        console.error('❌ Lỗi lấy wishlist IDs:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ.'
        });
    }
};

module.exports = { toggleWishlist, getWishlist, getWishlistIds };
