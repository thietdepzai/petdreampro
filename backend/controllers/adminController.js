/**
 * ============================================
 * CONTROLLER ADMIN (Quản trị) - NÂNG CẤP
 * ============================================
 * Xử lý:
 * - Thống kê doanh thu, đơn hàng, thú cưng
 * - Thống kê theo danh mục (cho đồ thị)
 * - Danh sách tất cả đơn hàng
 * - Xác nhận đơn hàng
 * - Thêm sản phẩm mới
 * - Danh sách tất cả thú cưng (cho quản lý)
 * - Cập nhật trạng thái thú cưng (hết hàng / có hàng)
 * - Thú cưng đã bán (theo danh mục)
 */

const pool = require('../config/db');

// =====================
// THỐNG KÊ TỔNG QUAN (nâng cấp)
// =====================
const getStats = async (req, res) => {
    try {
        // 1. Tổng doanh thu đã giao
        const [revenueResult] = await pool.query(
            `SELECT COALESCE(SUM(total_amount), 0) AS total_revenue 
             FROM orders WHERE order_status = 'delivered'`
        );

        // 2. Tổng số đơn hàng
        const [orderCountResult] = await pool.query(
            'SELECT COUNT(*) AS total_orders FROM orders'
        );

        // 3. Đơn chờ xác nhận
        const [pendingResult] = await pool.query(
            `SELECT COUNT(*) AS pending_orders FROM orders WHERE order_status = 'pending'`
        );

        // 4. Thú cưng đang bán
        const [availablePetsResult] = await pool.query(
            `SELECT COUNT(*) AS available_pets FROM pets WHERE status = 'available'`
        );

        // 5. Thú cưng đã bán
        const [soldPetsResult] = await pool.query(
            `SELECT COUNT(*) AS sold_pets FROM pets WHERE status = 'sold'`
        );

        // 6. Tổng khách hàng
        const [userCountResult] = await pool.query(
            `SELECT COUNT(*) AS total_users FROM users WHERE role = 'customer'`
        );

        // 7. Doanh thu xác nhận
        const [confirmedRevenue] = await pool.query(
            `SELECT COALESCE(SUM(total_amount), 0) AS confirmed_revenue 
             FROM orders WHERE order_status IN ('confirmed', 'shipping', 'delivered')`
        );

        // 8. Thống kê thú cưng theo danh mục
        const [categoryStats] = await pool.query(
            `SELECT c.category_name, c.category_id,
                    COUNT(p.pet_id) AS total,
                    SUM(CASE WHEN p.status = 'available' THEN 1 ELSE 0 END) AS available,
                    SUM(CASE WHEN p.status = 'sold' THEN 1 ELSE 0 END) AS sold
             FROM categories c
             LEFT JOIN pets p ON c.category_id = p.category_id
             GROUP BY c.category_id, c.category_name
             ORDER BY c.category_id ASC`
        );

        // 9. Doanh thu theo tháng (6 tháng gần nhất)
        const [monthlyRevenue] = await pool.query(
            `SELECT 
                DATE_FORMAT(created_at, '%Y-%m') AS month,
                COALESCE(SUM(total_amount), 0) AS revenue,
                COUNT(*) AS order_count
             FROM orders 
             WHERE order_status IN ('confirmed', 'shipping', 'delivered')
               AND created_at >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
             GROUP BY DATE_FORMAT(created_at, '%Y-%m')
             ORDER BY month ASC`
        );

        // 10. Đơn hàng theo trạng thái
        const [ordersByStatus] = await pool.query(
            `SELECT order_status, COUNT(*) AS count 
             FROM orders GROUP BY order_status`
        );

        // 11. Top thú cưng bán chạy (giá cao nhất đã bán)
        const [topSold] = await pool.query(
            `SELECT p.name, p.breed, p.price, p.image_url, c.category_name
             FROM pets p
             JOIN categories c ON p.category_id = c.category_id
             WHERE p.status = 'sold'
             ORDER BY p.price DESC
             LIMIT 5`
        );

        res.json({
            success: true,
            data: {
                total_revenue: Number(revenueResult[0].total_revenue),
                confirmed_revenue: Number(confirmedRevenue[0].confirmed_revenue),
                total_orders: orderCountResult[0].total_orders,
                pending_orders: pendingResult[0].pending_orders,
                available_pets: availablePetsResult[0].available_pets,
                sold_pets: soldPetsResult[0].sold_pets,
                total_users: userCountResult[0].total_users,
                category_stats: categoryStats,
                monthly_revenue: monthlyRevenue,
                orders_by_status: ordersByStatus,
                top_sold: topSold
            }
        });

    } catch (error) {
        console.error('❌ Lỗi lấy thống kê:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    }
};

// =====================
// LẤY DANH SÁCH TẤT CẢ ĐƠN HÀNG
// =====================
const getAllOrders = async (req, res) => {
    try {
        const [orders] = await pool.query(
            `SELECT o.*, u.full_name AS customer_name, u.email AS customer_email, u.phone AS customer_phone
             FROM orders o
             JOIN users u ON o.user_id = u.user_id
             ORDER BY o.created_at DESC`
        );

        for (let order of orders) {
            const [details] = await pool.query(
                `SELECT od.*, p.name AS pet_name, p.breed, p.image_url
                 FROM order_details od
                 JOIN pets p ON od.pet_id = p.pet_id
                 WHERE od.order_id = ?`,
                [order.order_id]
            );
            order.items = details;
        }

        res.json({ success: true, data: orders });

    } catch (error) {
        console.error('❌ Lỗi lấy đơn hàng:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    }
};

// =====================
// XÁC NHẬN ĐƠN HÀNG
// =====================
const confirmOrder = async (req, res) => {
    const connection = await pool.getConnection();

    try {
        const { orderId } = req.params;
        await connection.beginTransaction();

        const [orders] = await connection.query(
            'SELECT * FROM orders WHERE order_id = ?', [orderId]
        );

        if (orders.length === 0) {
            await connection.rollback();
            return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng.' });
        }

        if (orders[0].order_status !== 'pending') {
            await connection.rollback();
            return res.status(400).json({
                success: false,
                message: `Đơn hàng đang ở trạng thái "${orders[0].order_status}", không thể xác nhận.`
            });
        }

        await connection.query(
            `UPDATE orders SET order_status = 'confirmed' WHERE order_id = ?`, [orderId]
        );

        const [orderDetails] = await connection.query(
            'SELECT pet_id FROM order_details WHERE order_id = ?', [orderId]
        );

        if (orderDetails.length > 0) {
            const petIds = orderDetails.map(d => d.pet_id);
            await connection.query(
                `UPDATE pets SET status = 'sold' WHERE pet_id IN (?)`, [petIds]
            );
        }

        await connection.commit();
        res.json({ success: true, message: `Đơn hàng #${orderId} đã được xác nhận thành công!` });

    } catch (error) {
        await connection.rollback();
        console.error('❌ Lỗi xác nhận đơn hàng:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    } finally {
        connection.release();
    }
};

// =====================
// THÊM SẢN PHẨM MỚI
// =====================

// =====================
// CẬP NHẬT TRẠNG THÁI ĐƠN HÀNG (admin chuyển trạng thái)
// =====================
const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        const validStatuses = ['pending', 'confirmed', 'shipping', 'delivered', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ success: false, message: 'Trạng thái không hợp lệ.' });
        }

        const [order] = await pool.query('SELECT * FROM orders WHERE order_id = ?', [orderId]);
        if (order.length === 0) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng.' });
        }

        // Quy tắc chuyển trạng thái
        const flow = { pending: ['confirmed', 'cancelled'], confirmed: ['shipping', 'cancelled'], shipping: ['delivered'], delivered: [], cancelled: [] };
        if (!flow[order[0].order_status]?.includes(status)) {
            return res.status(400).json({ success: false, message: `Không thể chuyển từ "${order[0].order_status}" sang "${status}".` });
        }

        await pool.query('UPDATE orders SET order_status = ? WHERE order_id = ?', [status, orderId]);

        const statusLabels = { confirmed: 'Đã xác nhận', shipping: 'Đang vận chuyển', delivered: 'Đã giao hàng', cancelled: 'Đã huỷ' };
        res.json({ success: true, message: `Đơn #${orderId} → ${statusLabels[status]}` });
    } catch (error) {
        console.error('❌ Lỗi cập nhật trạng thái:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    }
};

// =====================
// THÊM SẢN PHẨM MỚI
// =====================
const addPet = async (req, res) => {
    try {
        const { category_id, name, breed, origin, age, gender, price, image_url, description, health_status, vaccination_status } = req.body;

        // Validate
        if (!category_id || !name || !breed || !price) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng điền đầy đủ: tên, giống, danh mục và giá.'
            });
        }

        const [result] = await pool.query(
            `INSERT INTO pets (category_id, name, breed, origin, age, gender, price, image_url, description, health_status, vaccination_status, status) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'available')`,
            [category_id, name, breed, origin || null, age || null, gender || 'male', price, image_url || null, description || null, health_status || 'Khỏe mạnh', vaccination_status || 'Đã tiêm phòng đầy đủ']
        );

        res.json({
            success: true,
            message: `Đã thêm thú cưng "${name}" thành công!`,
            data: { pet_id: result.insertId }
        });

    } catch (error) {
        console.error('❌ Lỗi thêm sản phẩm:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    }
};

// =====================
// LẤY TẤT CẢ THÚ CƯNG (cho admin quản lý)
// =====================
const getAllPets = async (req, res) => {
    try {
        const [pets] = await pool.query(
            `SELECT p.*, c.category_name 
             FROM pets p 
             JOIN categories c ON p.category_id = c.category_id 
             ORDER BY p.created_at DESC`
        );
        res.json({ success: true, data: pets });
    } catch (error) {
        console.error('❌ Lỗi lấy danh sách thú cưng:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    }
};

// =====================
// CẬP NHẬT TRẠNG THÁI THÚ CƯNG (available / sold)
// =====================
const updatePetStatus = async (req, res) => {
    try {
        const { petId } = req.params;
        const { status } = req.body;

        if (!['available', 'sold'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Trạng thái không hợp lệ. Chỉ chấp nhận: available, sold.'
            });
        }

        const [result] = await pool.query(
            'UPDATE pets SET status = ? WHERE pet_id = ?',
            [status, petId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy thú cưng.' });
        }

        res.json({
            success: true,
            message: `Đã cập nhật trạng thái thú cưng #${petId} → ${status === 'available' ? 'Đang bán' : 'Hết hàng / Đã bán'}`
        });

    } catch (error) {
        console.error('❌ Lỗi cập nhật trạng thái:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    }
};

// =====================
// CHỈNH SỬA THÔNG TIN THÚ CƯNG
// =====================
const updatePet = async (req, res) => {
    try {
        const { petId } = req.params;
        const { category_id, name, breed, origin, age, gender, price, image_url, description, health_status, vaccination_status } = req.body;

        if (!name || !breed || !price) {
            return res.status(400).json({ success: false, message: 'Vui lòng điền đầy đủ: tên, giống và giá.' });
        }

        const [result] = await pool.query(
            `UPDATE pets SET category_id=?, name=?, breed=?, origin=?, age=?, gender=?, price=?, image_url=?, description=?, health_status=?, vaccination_status=? WHERE pet_id=?`,
            [category_id, name, breed, origin||null, age||null, gender||'male', price, image_url||null, description||null, health_status||'Khỏe mạnh', vaccination_status||'Đã tiêm phòng đầy đủ', petId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy thú cưng.' });
        }

        res.json({ success: true, message: `Đã cập nhật thú cưng "${name}" thành công!` });
    } catch (error) {
        console.error('❌ Lỗi cập nhật thú cưng:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    }
};

// =====================
// XÓA THÚ CƯNG
// =====================
const deletePet = async (req, res) => {
    try {
        const { petId } = req.params;

        // Kiểm tra thú cưng tồn tại
        const [pet] = await pool.query('SELECT * FROM pets WHERE pet_id = ?', [petId]);
        if (pet.length === 0) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm.' });
        }

        // Xóa thú cưng (wishlist & order_details sẽ tự xóa nhờ ON DELETE CASCADE)
        await pool.query('DELETE FROM pets WHERE pet_id = ?', [petId]);

        res.json({ success: true, message: `Đã xóa sản phẩm "${pet[0].name}" thành công!` });

    } catch (error) {
        console.error('❌ Lỗi xóa sản phẩm:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    }
};

// =====================
// LẤY DANH MỤC (cho form thêm sản phẩm)
// =====================
const getCategories = async (req, res) => {
    try {
        const [categories] = await pool.query(
            'SELECT * FROM categories ORDER BY category_id ASC'
        );
        res.json({ success: true, data: categories });
    } catch (error) {
        console.error('❌ Lỗi lấy danh mục:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    }
};

// =====================
// THÊM DANH MỤC MỚI
// =====================
const addCategory = async (req, res) => {
    try {
        const { category_name, description } = req.body;
        if (!category_name) {
            return res.status(400).json({ success: false, message: 'Vui lòng nhập tên danh mục.' });
        }
        
        const [result] = await pool.query(
            'INSERT INTO categories (category_name, description) VALUES (?, ?)',
            [category_name, description || null]
        );
        res.json({ success: true, message: `Đã thêm danh mục "${category_name}" thành công!` });
    } catch (error) {
        console.error('❌ Lỗi thêm danh mục:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    }
};

// =====================
// SỬA DANH MỤC
// =====================
const updateCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;
        const { category_name, description } = req.body;
        if (!category_name) {
            return res.status(400).json({ success: false, message: 'Vui lòng nhập tên danh mục.' });
        }
        
        const [result] = await pool.query(
            'UPDATE categories SET category_name = ?, description = ? WHERE category_id = ?',
            [category_name, description || null, categoryId]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy danh mục.' });
        }
        res.json({ success: true, message: `Đã cập nhật danh mục thành công!` });
    } catch (error) {
        console.error('❌ Lỗi sửa danh mục:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    }
};

// =====================
// XÓA DANH MỤC
// =====================
const deleteCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;
        
        // Kiểm tra xem danh mục có chứa thú cưng nào không
        const [pets] = await pool.query('SELECT COUNT(*) as total FROM pets WHERE category_id = ?', [categoryId]);
        if (pets[0].total > 0) {
            return res.status(400).json({ success: false, message: `Không thể xóa vì còn ${pets[0].total} thú cưng trong danh mục này.` });
        }

        const [result] = await pool.query('DELETE FROM categories WHERE category_id = ?', [categoryId]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy danh mục.' });
        }
        res.json({ success: true, message: 'Đã xóa danh mục thành công!' });
    } catch (error) {
        console.error('❌ Lỗi xóa danh mục:', error);
        res.status(500).json({ success: false, message: 'Lỗi máy chủ.' });
    }
};

module.exports = { getStats, getAllOrders, confirmOrder, updateOrderStatus, addPet, getAllPets, updatePetStatus, updatePet, deletePet, getCategories, addCategory, updateCategory, deleteCategory };
