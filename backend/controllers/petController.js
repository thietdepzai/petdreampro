/**
 * ============================================
 * CONTROLLER THÚ CƯNG (Pets)
 * ============================================
 * Xử lý logic truy vấn danh sách thú cưng:
 * - Lấy tất cả thú cưng (có phân trang, lọc)
 * - Lấy theo danh mục
 * - Lấy chi tiết 1 thú cưng
 * - Lấy danh sách danh mục
 */

const pool = require('../config/db');

// =====================
// LẤY TẤT CẢ THÚ CƯNG (có lọc & phân trang)
// =====================
const getAllPets = async (req, res) => {
    try {
        const { status, category_id, search, page = 1, limit = 12 } = req.query;
        
        let query = `
            SELECT p.*, c.category_name 
            FROM pets p 
            JOIN categories c ON p.category_id = c.category_id 
            WHERE 1=1
        `;
        const params = [];

        // Lọc theo trạng thái (available/sold)
        if (status) {
            query += ' AND p.status = ?';
            params.push(status);
        }

        // Lọc theo danh mục
        if (category_id) {
            query += ' AND p.category_id = ?';
            params.push(category_id);
        }

        // Tìm kiếm theo tên hoặc giống
        if (search) {
            query += ' AND (p.name LIKE ? OR p.breed LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }

        // Sắp xếp mới nhất lên trước
        query += ' ORDER BY p.created_at DESC';

        // Phân trang
        const offset = (parseInt(page) - 1) * parseInt(limit);
        query += ' LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);

        const [pets] = await pool.query(query, params);

        // Đếm tổng số kết quả (cho phân trang)
        let countQuery = `
            SELECT COUNT(*) as total 
            FROM pets p 
            WHERE 1=1
        `;
        const countParams = [];

        if (status) {
            countQuery += ' AND p.status = ?';
            countParams.push(status);
        }
        if (category_id) {
            countQuery += ' AND p.category_id = ?';
            countParams.push(category_id);
        }
        if (search) {
            countQuery += ' AND (p.name LIKE ? OR p.breed LIKE ?)';
            countParams.push(`%${search}%`, `%${search}%`);
        }

        const [countResult] = await pool.query(countQuery, countParams);

        res.json({
            success: true,
            data: pets,
            pagination: {
                total: countResult[0].total,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(countResult[0].total / parseInt(limit))
            }
        });

    } catch (error) {
        console.error('❌ Lỗi lấy danh sách thú cưng:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ.'
        });
    }
};

// =====================
// LẤY THÚ CƯNG THEO DANH MỤC
// =====================
const getPetsByCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;

        // Kiểm tra danh mục có tồn tại không
        const [category] = await pool.query(
            'SELECT * FROM categories WHERE category_id = ?',
            [categoryId]
        );

        if (category.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy danh mục này.'
            });
        }

        // Lấy thú cưng theo danh mục (chỉ lấy available)
        const [pets] = await pool.query(
            `SELECT p.*, c.category_name 
             FROM pets p 
             JOIN categories c ON p.category_id = c.category_id 
             WHERE p.category_id = ? AND p.status = 'available'
             ORDER BY p.created_at DESC`,
            [categoryId]
        );

        res.json({
            success: true,
            category: category[0],
            data: pets,
            total: pets.length
        });

    } catch (error) {
        console.error('❌ Lỗi lấy thú cưng theo danh mục:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ.'
        });
    }
};

// =====================
// LẤY CHI TIẾT 1 THÚ CƯNG
// =====================
const getPetById = async (req, res) => {
    try {
        const { petId } = req.params;

        const [pets] = await pool.query(
            `SELECT p.*, c.category_name 
             FROM pets p 
             JOIN categories c ON p.category_id = c.category_id 
             WHERE p.pet_id = ?`,
            [petId]
        );

        if (pets.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thú cưng này.'
            });
        }

        res.json({
            success: true,
            data: pets[0]
        });

    } catch (error) {
        console.error('❌ Lỗi lấy chi tiết thú cưng:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ.'
        });
    }
};

// =====================
// LẤY DANH SÁCH DANH MỤC
// =====================
const getCategories = async (req, res) => {
    try {
        const [categories] = await pool.query(
            'SELECT * FROM categories ORDER BY category_id ASC'
        );

        res.json({
            success: true,
            data: categories
        });

    } catch (error) {
        console.error('❌ Lỗi lấy danh mục:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi máy chủ.'
        });
    }
};

module.exports = { getAllPets, getPetsByCategory, getPetById, getCategories };
