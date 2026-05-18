/**
 * ============================================
 * CẤU HÌNH KẾT NỐI DATABASE (Pool Connection)
 * ============================================
 * Sử dụng mysql2 với Pool connection để tối ưu hiệu suất.
 * Pool sẽ tự quản lý và tái sử dụng các kết nối.
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

// Tạo Pool kết nối đến MySQL
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'petdream_v2',
    
    // Cấu hình Pool
    waitForConnections: true,   // Chờ khi hết kết nối thay vì báo lỗi
    connectionLimit: 10,        // Tối đa 10 kết nối đồng thời
    queueLimit: 0,              // Không giới hạn hàng đợi
    enableKeepAlive: true,      // Giữ kết nối sống
    keepAliveInitialDelay: 0
});

// Kiểm tra kết nối khi khởi động
pool.getConnection()
    .then(connection => {
        console.log('✅ Kết nối MySQL thành công! Database:', process.env.DB_NAME);
        connection.release(); // Trả kết nối về pool
    })
    .catch(err => {
        console.error('❌ Lỗi kết nối MySQL:', err.message);
        console.error('👉 Hãy kiểm tra lại thông tin trong file .env');
    });

module.exports = pool;
