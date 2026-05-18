/**
 * ============================================
 * ROUTES THÚ CƯNG (Pet Routes)
 * ============================================
 * GET /api/pets              → Lấy tất cả thú cưng (có lọc, phân trang)
 * GET /api/pets/categories   → Lấy danh sách danh mục
 * GET /api/pets/category/:id → Lấy thú cưng theo danh mục
 * GET /api/pets/:id          → Lấy chi tiết 1 thú cưng
 */

const express = require('express');
const router = express.Router();
const { getAllPets, getPetsByCategory, getPetById, getCategories } = require('../controllers/petController');

// Lấy danh sách danh mục (đặt trước /:petId để tránh conflict)
router.get('/categories', getCategories);

// Lấy tất cả thú cưng (hỗ trợ query: ?status=available&category_id=1&search=poodle)
router.get('/', getAllPets);

// Lấy thú cưng theo danh mục
router.get('/category/:categoryId', getPetsByCategory);

// Lấy chi tiết 1 thú cưng theo ID
router.get('/:petId', getPetById);

module.exports = router;
