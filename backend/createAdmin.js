/**
 * Script tạo tài khoản Admin cho PetDream
 * Chạy 1 lần duy nhất: node createAdmin.js
 */
const bcrypt = require('bcrypt');
const pool = require('./config/db');

async function createAdmin() {
    try {
        const email = 'admin@petdream.vn';
        const password = 'admin123'; // Mật khẩu admin
        const hashedPassword = await bcrypt.hash(password, 10);

        // Xoá admin cũ (nếu có) và tạo mới
        await pool.query('DELETE FROM users WHERE email = ?', [email]);
        await pool.query(
            'INSERT INTO users (full_name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)',
            ['Admin PetDream', email, hashedPassword, '0901234567', 'admin']
        );

        console.log('✅ Tạo tài khoản admin thành công!');
        console.log('📧 Email: admin@petdream.vn');
        console.log('🔒 Mật khẩu: admin123');
        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        process.exit(1);
    }
}

createAdmin();
