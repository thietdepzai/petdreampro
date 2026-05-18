const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getStats, getAllOrders, confirmOrder, updateOrderStatus, addPet, getAllPets, updatePetStatus, updatePet, deletePet, getCategories, addCategory, updateCategory, deleteCategory } = require('../controllers/adminController');
const verifyToken = require('../middleware/auth');
const checkRole = require('../middleware/checkRole');

// Cấu hình Multer upload ảnh
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
    filename: (req, file, cb) => {
        const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'pet-' + unique + path.extname(file.originalname));
    }
});
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // Max 5MB
    fileFilter: (req, file, cb) => {
        const allowed = /jpeg|jpg|png|gif|webp/;
        if (allowed.test(path.extname(file.originalname).toLowerCase()) && allowed.test(file.mimetype)) cb(null, true);
        else cb(new Error('Chỉ chấp nhận file ảnh (jpg, png, gif, webp)'));
    }
});

// Bảo vệ tất cả routes admin
router.use(verifyToken);
router.use(checkRole('admin'));

// Thống kê
router.get('/stats', getStats);

// Đơn hàng
router.get('/orders', getAllOrders);
router.put('/orders/:orderId/confirm', confirmOrder);
router.put('/orders/:orderId/status', updateOrderStatus);

// Quản lý thú cưng
router.get('/pets', getAllPets);
router.post('/pets', addPet);
router.put('/pets/:petId/status', updatePetStatus);
router.put('/pets/:petId', updatePet);
router.delete('/pets/:petId', deletePet);

// Danh mục
router.get('/categories', getCategories);
router.post('/categories', addCategory);
router.put('/categories/:categoryId', updateCategory);
router.delete('/categories/:categoryId', deleteCategory);

// Upload ảnh
router.post('/upload', upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).json({ success: false, message: 'Chưa chọn file ảnh' });
    const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    res.json({ success: true, data: { url: imageUrl, filename: req.file.filename } });
});

module.exports = router;
