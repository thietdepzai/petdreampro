/**
 * Script thêm danh mục Bò sát, Côn trùng + 3 sản phẩm mới
 */
const pool = require('./config/db');

const seed = async () => {
    try {
        console.log('🔧 Thêm danh mục mới...');

        // Thêm danh mục Bò sát
        const [cat1] = await pool.query(
            `INSERT INTO categories (category_name, description, image_url) VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE category_name=category_name`,
            ['Bò sát', 'Các loài bò sát cảnh: rồng úc, trăn, tắc kè...', 'https://images.unsplash.com/photo-1504450874802-0ba2bcd659e0?w=400']
        );
        const reptileId = cat1.insertId || (await pool.query("SELECT category_id FROM categories WHERE category_name='Bò sát'"))[0][0]?.category_id;
        console.log(`✅ Danh mục "Bò sát" → ID: ${reptileId}`);

        // Thêm danh mục Côn trùng
        const [cat2] = await pool.query(
            `INSERT INTO categories (category_name, description, image_url) VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE category_name=category_name`,
            ['Côn trùng', 'Các loài côn trùng thú vị: bọ cánh cứng, bọ ngựa...', 'https://images.unsplash.com/photo-1568667256549-094345857637?w=400']
        );
        const insectId = cat2.insertId || (await pool.query("SELECT category_id FROM categories WHERE category_name='Côn trùng'"))[0][0]?.category_id;
        console.log(`✅ Danh mục "Côn trùng" → ID: ${insectId}`);

        console.log('\n🐾 Thêm sản phẩm mới...');

        // 1. Rồng úc
        await pool.query(
            `INSERT INTO pets (category_id, name, breed, origin, age, gender, price, image_url, description, health_status, vaccination_status, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [reptileId, 'Spike', 'Rồng Úc (Bearded Dragon)', 'Úc', '4 tháng', 'male', 3500000,
            'https://images.unsplash.com/photo-1504450874802-0ba2bcd659e0?w=400',
            'Rồng Úc (Bearded Dragon) hiền lành, dễ nuôi, thích được vuốt ve. Màu sắc đẹp, ăn rau củ và côn trùng. Phù hợp cho người mới bắt đầu nuôi bò sát.',
            'Khỏe mạnh', 'Không yêu cầu', 'available']
        );
        console.log('✅ Đã thêm: Spike - Rồng Úc');

        // 2. Trăn mini trắng
        await pool.query(
            `INSERT INTO pets (category_id, name, breed, origin, age, gender, price, image_url, description, health_status, vaccination_status, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [reptileId, 'Snow', 'Trăn Mini Trắng (Ball Python Leucistic)', 'Châu Phi', '6 tháng', 'female', 5000000,
            'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=400',
            'Trăn Ball Python Leucistic (trắng tuyền) cực kỳ đẹp mắt, tính cách hiền lành, không độc. Kích thước nhỏ gọn, dễ chăm sóc. Ăn chuột đông lạnh.',
            'Khỏe mạnh', 'Không yêu cầu', 'available']
        );
        console.log('✅ Đã thêm: Snow - Trăn Mini Trắng');

        // 3. Bọ cánh cứng tê giác
        await pool.query(
            `INSERT INTO pets (category_id, name, breed, origin, age, gender, price, image_url, description, health_status, vaccination_status, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [insectId, 'Titan', 'Bọ Cánh Cứng Tê Giác (Rhinoceros Beetle)', 'Đông Nam Á', '3 tháng', 'male', 800000,
            'https://images.unsplash.com/photo-1568667256549-094345857637?w=400',
            'Bọ cánh cứng tê giác (Dynastinae) với chiếc sừng ấn tượng, là thú cưng độc đáo được nhiều người yêu thích. Dễ nuôi, ăn trái cây chín.',
            'Khỏe mạnh', 'Không yêu cầu', 'available']
        );
        console.log('✅ Đã thêm: Titan - Bọ Cánh Cứng Tê Giác');

        console.log('\n🎉 Hoàn thành! Đã thêm 2 danh mục + 3 sản phẩm mới.');
        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        process.exit(1);
    }
};

seed();
