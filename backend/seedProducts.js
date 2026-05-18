/**
 * Script thêm sản phẩm: Phụ kiện vẹt, Thuốc, Chuồng
 */
const pool = require('./config/db');

const seed = async () => {
    try {
        // Kiểm tra/tạo danh mục Vẹt
        let [rows] = await pool.query("SELECT category_id FROM categories WHERE category_name='Vẹt'");
        let vetId = rows[0]?.category_id;
        if (!vetId) {
            const [r] = await pool.query("INSERT INTO categories (category_name, description, image_url) VALUES ('Vẹt','Các giống vẹt cảnh','https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400')");
            vetId = r.insertId;
        }
        console.log(`✅ Vẹt category_id: ${vetId}`);

        // Tạo danh mục mới
        const [cat1] = await pool.query("INSERT INTO categories (category_name, description, image_url) VALUES (?,?,?) ON DUPLICATE KEY UPDATE category_name=category_name",
            ['Phụ kiện Vẹt', 'Đồ chơi, thức ăn, hạt cho vẹt', 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400']);
        let accId = cat1.insertId || (await pool.query("SELECT category_id FROM categories WHERE category_name='Phụ kiện Vẹt'"))[0][0]?.category_id;

        const [cat2] = await pool.query("INSERT INTO categories (category_name, description, image_url) VALUES (?,?,?) ON DUPLICATE KEY UPDATE category_name=category_name",
            ['Thuốc thú cưng', 'Thuốc chăm sóc sức khỏe cho thú cưng', 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400']);
        let medId = cat2.insertId || (await pool.query("SELECT category_id FROM categories WHERE category_name='Thuốc thú cưng'"))[0][0]?.category_id;

        const [cat3] = await pool.query("INSERT INTO categories (category_name, description, image_url) VALUES (?,?,?) ON DUPLICATE KEY UPDATE category_name=category_name",
            ['Chuồng thú cưng', 'Chuồng, lồng, nhà cho thú cưng', 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400']);
        let cageId = cat3.insertId || (await pool.query("SELECT category_id FROM categories WHERE category_name='Chuồng thú cưng'"))[0][0]?.category_id;

        console.log(`✅ Phụ kiện Vẹt: ${accId}, Thuốc: ${medId}, Chuồng: ${cageId}`);

        const q = `INSERT INTO pets (category_id, name, breed, origin, age, gender, price, image_url, description, health_status, vaccination_status, status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`;

        // ===== 10 SẢN PHẨM PHỤ KIỆN VẸT =====
        console.log('\n🦜 Thêm phụ kiện vẹt...');
        const parrotProducts = [
            [accId, 'Hạt Hướng Dương Premium', 'Thức ăn hạt cho vẹt', 'Việt Nam', null, 'male', 120000,
            'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400',
            'Hạt hướng dương rang chín cao cấp, giàu dinh dưỡng. Thích hợp cho vẹt Cockatiel, Sun Conure. Gói 500g.', 'Còn hạn sử dụng', 'Không yêu cầu', 'available'],

            [accId, 'Hỗn hợp hạt 5 loại', 'Thức ăn hỗn hợp cho vẹt', 'Úc', null, 'male', 185000,
            'https://images.unsplash.com/photo-1574184726031-8b6e7a48f8b5?w=400',
            'Hỗn hợp 5 loại hạt: kê, lanh, cải, hướng dương, đậu phộng. Cung cấp đầy đủ vitamin. Gói 1kg.', 'Còn hạn sử dụng', 'Không yêu cầu', 'available'],

            [accId, 'Hạt Kê Vàng', 'Thức ăn hạt kê cho vẹt nhỏ', 'Ấn Độ', null, 'male', 65000,
            'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
            'Hạt kê vàng tự nhiên, phù hợp cho vẹt nhỏ như Budgie, Lovebird. Giàu protein và khoáng chất. Gói 500g.', 'Còn hạn sử dụng', 'Không yêu cầu', 'available'],

            [accId, 'Hạt Lanh Omega-3', 'Thức ăn bổ sung cho vẹt', 'Canada', null, 'male', 95000,
            'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400',
            'Hạt lanh giàu Omega-3, giúp lông vẹt bóng mượt và khỏe mạnh. Bổ sung hàng ngày. Gói 300g.', 'Còn hạn sử dụng', 'Không yêu cầu', 'available'],

            [accId, 'Bánh Kê Ép Thanh', 'Thanh thức ăn treo lồng', 'Đức', null, 'male', 55000,
            'https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=400',
            'Thanh bánh kê ép treo lồng, vừa là thức ăn vừa là đồ chơi. Vẹt sẽ thích mổ và ăn. Thanh 100g.', 'Còn hạn sử dụng', 'Không yêu cầu', 'available'],

            [accId, 'Xích đu Gỗ cho Vẹt', 'Đồ chơi xích đu', 'Việt Nam', null, 'male', 89000,
            'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=400',
            'Xích đu bằng gỗ tự nhiên an toàn, có chuông lắc. Giúp vẹt vận động và giải trí. Kích thước 15x20cm.', 'Mới 100%', 'Không yêu cầu', 'available'],

            [accId, 'Thang Leo Nhiều Màu', 'Đồ chơi thang leo cho vẹt', 'Trung Quốc', null, 'male', 75000,
            'https://images.unsplash.com/photo-1520808663317-647b476a81b9?w=400',
            'Thang leo bằng gỗ sơn nhiều màu, kích thích sự tò mò và vận động của vẹt. Có 8 bậc, dài 40cm.', 'Mới 100%', 'Không yêu cầu', 'available'],

            [accId, 'Bóng Chuông Đồ Chơi', 'Đồ chơi bóng có chuông', 'Hàn Quốc', null, 'male', 45000,
            'https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=400',
            'Bóng nhựa an toàn có chuông bên trong, phát ra tiếng khi vẹt chơi. Set 3 bóng nhiều màu.', 'Mới 100%', 'Không yêu cầu', 'available'],

            [accId, 'Gương Treo Lồng', 'Đồ chơi gương cho vẹt', 'Nhật Bản', null, 'male', 55000,
            'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400',
            'Gương tròn nhỏ treo trong lồng, vẹt thích soi gương và tương tác. Có chuông nhỏ bên dưới.', 'Mới 100%', 'Không yêu cầu', 'available'],

            [accId, 'Dây Thừng Leo Trèo', 'Đồ chơi dây thừng cho vẹt', 'Việt Nam', null, 'male', 110000,
            'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=400',
            'Dây thừng cotton tự nhiên, xoắn nhiều nút, vẹt có thể leo trèo và gặm. An toàn, bền chắc. Dài 60cm.', 'Mới 100%', 'Không yêu cầu', 'available'],
        ];
        for (const p of parrotProducts) {
            await pool.query(q, p);
            console.log(`  ✅ ${p[1]}`);
        }

        // ===== 6 SẢN PHẨM THUỐC =====
        console.log('\n💊 Thêm thuốc thú cưng...');
        const medicines = [
            [medId, 'Thuốc Xổ Giun Chó Mèo', 'Thuốc tẩy giun sán', 'Pháp', null, 'male', 85000,
            'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400',
            'Thuốc xổ giun dạng viên cho chó mèo, hiệu quả với nhiều loại giun sán. Dùng mỗi 3 tháng/lần. Hộp 4 viên.', 'Còn hạn sử dụng', 'Không yêu cầu', 'available'],

            [medId, 'Thuốc Nhỏ Gáy Trị Ve Rận', 'Thuốc trị ve rận cho chó mèo', 'Mỹ', null, 'male', 195000,
            'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400',
            'Thuốc nhỏ gáy trị ve, rận, bọ chét hiệu quả 30 ngày. Phù hợp chó mèo trên 2kg. Hộp 3 ống.', 'Còn hạn sử dụng', 'Không yêu cầu', 'available'],

            [medId, 'Vitamin Tổng Hợp Cho Chó', 'Vitamin bổ sung dinh dưỡng', 'Úc', null, 'male', 250000,
            'https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=400',
            'Vitamin tổng hợp A, D, E, K + khoáng chất giúp chó khỏe mạnh, lông bóng mượt. Hũ 100 viên.', 'Còn hạn sử dụng', 'Không yêu cầu', 'available'],

            [medId, 'Thuốc Trị Nấm Da Thú Cưng', 'Thuốc bôi trị nấm da', 'Thái Lan', null, 'male', 120000,
            'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400',
            'Thuốc bôi ngoài da trị nấm, viêm da cho chó mèo. Hiệu quả nhanh, an toàn. Tuýp 20ml.', 'Còn hạn sử dụng', 'Không yêu cầu', 'available'],

            [medId, 'Men Tiêu Hóa Cho Hamster/Thỏ', 'Men vi sinh đường ruột', 'Nhật Bản', null, 'male', 75000,
            'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400',
            'Men tiêu hóa probiotic dạng bột, hỗ trợ đường ruột cho hamster, thỏ, guinea pig. Gói 30g.', 'Còn hạn sử dụng', 'Không yêu cầu', 'available'],

            [medId, 'Thuốc Bổ Canxi Cho Bò Sát', 'Bột canxi bổ sung cho bò sát', 'Đức', null, 'male', 160000,
            'https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=400',
            'Bột canxi + D3 rắc lên thức ăn cho rồng úc, tắc kè, rùa. Ngăn ngừa bệnh mềm xương. Hũ 100g.', 'Còn hạn sử dụng', 'Không yêu cầu', 'available'],
        ];
        for (const p of medicines) {
            await pool.query(q, p);
            console.log(`  ✅ ${p[1]}`);
        }

        // ===== 6 SẢN PHẨM CHUỒNG =====
        console.log('\n🏠 Thêm chuồng thú cưng...');
        const cages = [
            [cageId, 'Lồng Chim Vẹt Cao Cấp', 'Lồng sắt sơn tĩnh điện cho vẹt', 'Trung Quốc', null, 'male', 850000,
            'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400',
            'Lồng vẹt bằng sắt sơn tĩnh điện, chống gỉ. Kích thước 45x45x65cm. Đi kèm máng ăn, máng nước, cầu đứng.', 'Mới 100%', 'Không yêu cầu', 'available'],

            [cageId, 'Chuồng Chó Lắp Ráp', 'Chuồng lưới cho chó nhỏ/trung', 'Việt Nam', null, 'male', 1200000,
            'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400',
            'Chuồng chó lắp ráp dễ dàng, lưới thép sơn tĩnh điện. Kích thước 75x50x55cm. Có khay vệ sinh rời.', 'Mới 100%', 'Không yêu cầu', 'available'],

            [cageId, 'Lồng Hamster 2 Tầng', 'Lồng hamster đa tầng có phụ kiện', 'Hàn Quốc', null, 'male', 450000,
            'https://images.unsplash.com/photo-1425082661507-bff71ae84a3c?w=400',
            'Lồng hamster 2 tầng acrylic trong suốt, đi kèm wheel chạy, bình nước, máng ăn, nhà ngủ. Kích thước 35x25x30cm.', 'Mới 100%', 'Không yêu cầu', 'available'],

            [cageId, 'Chuồng Thỏ Rộng Rãi', 'Chuồng thỏ sàn lưới thoáng', 'Nhật Bản', null, 'male', 680000,
            'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400',
            'Chuồng thỏ sàn lưới có khay hứng vệ sinh, cửa rộng dễ vệ sinh. Kích thước 60x40x45cm. Kèm máng cỏ.', 'Mới 100%', 'Không yêu cầu', 'available'],

            [cageId, 'Terrarium Bò Sát 60cm', 'Bể kính nuôi bò sát', 'Đức', null, 'male', 1500000,
            'https://images.unsplash.com/photo-1504450874802-0ba2bcd659e0?w=400',
            'Terrarium kính cường lực 60x40x40cm cho rồng úc, tắc kè. Có cửa trượt, lỗ thông gió, chốt khóa an toàn.', 'Mới 100%', 'Không yêu cầu', 'available'],

            [cageId, 'Nhà Mèo Bằng Gỗ 3 Tầng', 'Cat house gỗ thông tự nhiên', 'Việt Nam', null, 'male', 2200000,
            'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400',
            'Nhà mèo 3 tầng bằng gỗ thông tự nhiên, có trụ cào, võng nằm, lỗ chui. Kích thước 50x40x120cm. Chắc chắn, đẹp mắt.', 'Mới 100%', 'Không yêu cầu', 'available'],
        ];
        for (const p of cages) {
            await pool.query(q, p);
            console.log(`  ✅ ${p[1]}`);
        }

        console.log('\n🎉 Hoàn thành! Đã thêm 22 sản phẩm mới (10 vẹt + 6 thuốc + 6 chuồng).');
        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        process.exit(1);
    }
};

seed();
