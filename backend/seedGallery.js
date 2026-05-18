/**
 * Script tạo bảng pet_images và thêm ảnh mẫu cho từng thú cưng
 * Chạy: node seedGallery.js
 */
const pool = require('./config/db');

async function seedGallery() {
    try {
        // 1. Tạo bảng pet_images (lưu nhiều ảnh cho mỗi thú cưng)
        await pool.query(`
            CREATE TABLE IF NOT EXISTS pet_images (
                image_id INT AUTO_INCREMENT PRIMARY KEY,
                pet_id INT NOT NULL,
                image_url VARCHAR(500) NOT NULL,
                caption VARCHAR(255) DEFAULT NULL,
                is_primary TINYINT(1) DEFAULT 0,
                sort_order INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (pet_id) REFERENCES pets(pet_id) ON DELETE CASCADE
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        `);
        console.log('✅ Đã tạo bảng pet_images');

        // 2. Lấy danh sách tất cả pet
        const [pets] = await pool.query('SELECT pet_id, name, breed, image_url, category_id FROM pets');

        // 3. Thư viện ảnh Unsplash theo danh mục
        const galleryImages = {
            // Chó (category_id = 1)
            1: [
                'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600',
                'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600',
                'https://images.unsplash.com/photo-1477884213360-7e9d7dcc8f9b?w=600',
                'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=600',
                'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=600',
            ],
            // Mèo (category_id = 2)
            2: [
                'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600',
                'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=600',
                'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=600',
                'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=600',
                'https://images.unsplash.com/photo-1561948955-570b270e7c36?w=600',
            ],
            // Hamster (category_id = 3)
            3: [
                'https://images.unsplash.com/photo-1425082661507-bff71ae84a3c?w=600',
                'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=600',
                'https://images.unsplash.com/photo-1452721226468-f95fb66ebf83?w=600',
                'https://images.unsplash.com/photo-1535241749838-299277c6fc91?w=600',
            ],
            // Thỏ (category_id = 4)
            4: [
                'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600',
                'https://images.unsplash.com/photo-1452857297128-d9c29adba80b?w=600',
                'https://images.unsplash.com/photo-1535241749838-299277c6fc91?w=600',
                'https://images.unsplash.com/photo-1573316364756-33b0113e820b?w=600',
            ],
            // Vẹt (category_id = 5)
            5: [
                'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600',
                'https://images.unsplash.com/photo-1544923408-75c5cef46f14?w=600',
                'https://images.unsplash.com/photo-1503594384566-461fe158e797?w=600',
                'https://images.unsplash.com/photo-1517518005891-40e5e7a2ca49?w=600',
                'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=600',
            ]
        };

        const captions = ['Ảnh chính', 'Toàn thân', 'Cận mặt', 'Đang chơi', 'Dễ thương'];

        // 4. Thêm ảnh cho mỗi thú cưng
        for (const pet of pets) {
            const images = galleryImages[pet.category_id] || galleryImages[1];

            // Ảnh chính (từ bảng pets)
            await pool.query(
                'INSERT INTO pet_images (pet_id, image_url, caption, is_primary, sort_order) VALUES (?, ?, ?, 1, 0)',
                [pet.pet_id, pet.image_url, 'Ảnh chính']
            );

            // Thêm 3-4 ảnh phụ từ thư viện
            const extraCount = 2 + Math.floor(Math.random() * 3); // 2-4 ảnh phụ
            for (let i = 0; i < extraCount && i < images.length; i++) {
                if (images[i] !== pet.image_url) {
                    await pool.query(
                        'INSERT INTO pet_images (pet_id, image_url, caption, is_primary, sort_order) VALUES (?, ?, ?, 0, ?)',
                        [pet.pet_id, images[i], captions[i + 1] || `Ảnh ${i + 2}`, i + 1]
                    );
                }
            }
            console.log(`  📸 ${pet.name} (${pet.breed}): đã thêm ảnh gallery`);
        }

        console.log(`\n✅ Hoàn tất! Đã tạo thư viện ảnh cho ${pets.length} thú cưng.`);
        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        process.exit(1);
    }
}

seedGallery();
