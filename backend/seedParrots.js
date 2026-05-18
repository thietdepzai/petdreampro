/**
 * Script thêm danh mục Vẹt và các chú vẹt mẫu
 * Chạy: node seedParrots.js
 */
const pool = require('./config/db');

async function seedParrots() {
    try {
        // Thêm danh mục Vẹt
        const [catResult] = await pool.query(
            `INSERT INTO categories (category_name, description, image_url) VALUES (?, ?, ?)`,
            ['Vẹt', 'Các giống vẹt cảnh thông minh, biết nói, lông sặc sỡ', 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400']
        );
        const categoryId = catResult.insertId;
        console.log('✅ Đã thêm danh mục Vẹt, ID:', categoryId);

        // Thêm các chú vẹt
        const parrots = [
            [categoryId, 'Rio', 'Vẹt Macaw Xanh', 'Brazil', '1 năm', 'male', 35000000,
                'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400',
                'Vẹt Macaw Xanh cỡ lớn, lông xanh rực rỡ, rất thông minh và biết bắt chước tiếng người.',
                'Khỏe mạnh', 'Đã tiêm phòng đầy đủ', 'available'],
            [categoryId, 'Coco', 'Vẹt Cockatiel', 'Úc', '6 tháng', 'female', 2500000,
                'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=400',
                'Vẹt Cockatiel má hồng đáng yêu, tính cách hiền lành, thích huýt sáo.',
                'Khỏe mạnh', 'Đã tiêm phòng', 'available'],
            [categoryId, 'Lucky', 'Vẹt Alexandrine', 'Ấn Độ', '8 tháng', 'male', 5000000,
                'https://images.unsplash.com/photo-1544923408-75c5cef46f14?w=400',
                'Vẹt Alexandrine lông xanh lá, cổ đỏ nổi bật, có khả năng nói tốt.',
                'Khỏe mạnh', 'Đã tiêm 2 mũi', 'available'],
            [categoryId, 'Sunny', 'Vẹt Sun Conure', 'Nam Mỹ', '5 tháng', 'female', 8000000,
                'https://images.unsplash.com/photo-1503594384566-461fe158e797?w=400',
                'Vẹt Sun Conure lông vàng cam rực rỡ như mặt trời, rất quấn chủ.',
                'Khỏe mạnh', 'Đã tiêm phòng đầy đủ', 'available'],
            [categoryId, 'Pepper', 'Vẹt African Grey', 'Congo', '2 năm', 'male', 45000000,
                'https://images.unsplash.com/photo-1517518005891-40e5e7a2ca49?w=400',
                'Vẹt Xám Châu Phi - giống vẹt thông minh nhất thế giới, vốn từ vựng lên đến 1000 từ.',
                'Khỏe mạnh', 'Đã tiêm phòng đầy đủ', 'available'],
        ];

        for (const p of parrots) {
            await pool.query(
                `INSERT INTO pets (category_id, name, breed, origin, age, gender, price, image_url, description, health_status, vaccination_status, status)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, p
            );
            console.log(`  🦜 Đã thêm: ${p[1]} (${p[2]})`);
        }

        console.log(`\n✅ Hoàn tất! Đã thêm ${parrots.length} chú vẹt vào danh mục Vẹt.`);
        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        process.exit(1);
    }
}

seedParrots();
