/**
 * ============================================
 * CONTROLLER ĐƠN HÀNG (Orders)
 * ============================================
 * Xử lý logic tạo đơn hàng và xem lịch sử mua.
 * Khi tạo đơn → cập nhật status thú cưng sang 'sold'.
 * Sử dụng Transaction để đảm bảo tính toàn vẹn dữ liệu.
 */

const pool = require('../config/db');

// =====================
// TẠO ĐƠN HÀNG MỚI
// =====================
const createOrder = async (req, res) => {
    // Lấy kết nối riêng để dùng Transaction
    const connection = await pool.getConnection();

    try {
        const { pet_ids, shipping_address, phone, note } = req.body;
        const user_id = req.user.user_id; // Lấy từ JWT token

        // Kiểm tra dữ liệu đầu vào
        if (!pet_ids || !Array.isArray(pet_ids) || pet_ids.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng chọn ít nhất 1 thú cưng để mua.'
            });
        }

        if (!shipping_address || !phone) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập đầy đủ địa chỉ giao hàng và số điện thoại.'
            });
        }

        // Bắt đầu Transaction
        await connection.beginTransaction();

        // Kiểm tra tất cả thú cưng có available không
        const [pets] = await connection.query(
            `SELECT pet_id, name, price, status 
             FROM pets 
             WHERE pet_id IN (?) AND status = 'available'`,
            [pet_ids]
        );

        // Nếu số thú cưng available < số yêu cầu → có con đã bán
        if (pets.length !== pet_ids.length) {
            await connection.rollback();
            return res.status(400).json({
                success: false,
                message: 'Một hoặc nhiều thú cưng đã được bán. Vui lòng chọn lại.'
            });
        }

        // Tính tổng tiền đơn hàng
        const totalAmount = pets.reduce((sum, pet) => sum + Number(pet.price), 0);

        // Tạo đơn hàng trong bảng orders
        const [orderResult] = await connection.query(
            `INSERT INTO orders (user_id, total_amount, shipping_address, phone, note) 
             VALUES (?, ?, ?, ?, ?)`,
            [user_id, totalAmount, shipping_address, phone, note || null]
        );

        const orderId = orderResult.insertId;

        // Thêm chi tiết đơn hàng vào bảng order_details
        const orderDetailsValues = pets.map(pet => [orderId, pet.pet_id, pet.price]);
        await connection.query(
            'INSERT INTO order_details (order_id, pet_id, price) VALUES ?',
            [orderDetailsValues]
        );

        // ⚡ CẬP NHẬT STATUS THÚ CƯNG SANG 'sold'
        await connection.query(
            `UPDATE pets SET status = 'sold' WHERE pet_id IN (?)`,
            [pet_ids]
        );

        // Commit transaction → hoàn tất
        await connection.commit();

        res.status(201).json({
            success: true,
            message: 'Đặt hàng thành công! Cảm ơn bạn đã mua tại PetDream.',
            data: {
                order_id: orderId,
                total_amount: totalAmount,
                items: pets.map(p => ({ pet_id: p.pet_id, name: p.name, price: p.price })),
                shipping_address,
                phone
            }
        });

    } catch (error) {
        // Nếu lỗi → rollback toàn bộ
        await connection.rollback();
        console.error('❌ Lỗi tạo đơn hàng:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi khi tạo đơn hàng. Vui lòng thử lại.'
        });
    } finally {
        // Luôn trả kết nối về pool
        connection.release();
    }
};

// =====================
// XEM LỊCH SỬ ĐƠN HÀNG (của user đang đăng nhập)
// =====================
const getMyOrders = async (req, res) => {
    try {
        const user_id = req.user.user_id;

        // Lấy danh sách đơn hàng
        const [orders] = await pool.query(
            `SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC`,
            [user_id]
        );

        // Lấy chi tiết từng đơn hàng
        for (let order of orders) {
            const [details] = await pool.query(
                `SELECT od.*, p.name, p.breed, p.image_url 
                 FROM order_details od 
                 JOIN pets p ON od.pet_id = p.pet_id 
                 WHERE od.order_id = ?`,
                [order.order_id]
            );
            order.items = details;
        }

        res.json({
            success: true,
            data: orders,
            total: orders.length
        });

    } catch (error) {
        console.error('❌ Lỗi lấy lịch sử đơn hàng:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ.'
        });
    }
};

module.exports = { createOrder, getMyOrders };
