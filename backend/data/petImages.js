/**
 * ============================================
 * THƯ VIỆN ẢNH SẢN PHẨM PETDREAM
 * ============================================
 * File chứa tất cả URL ảnh sản phẩm, được tổ chức theo danh mục.
 * Dùng để:
 * - Tham chiếu khi thêm sản phẩm mới
 * - Làm nguồn ảnh cho gallery
 * - Seed data vào database
 * 
 * Nguồn ảnh: Unsplash (miễn phí, chất lượng cao)
 */

const petImages = {

    // =============================================
    // 🐕 CHÓ (category_id = 1)
    // =============================================
    cho: {
        categoryName: 'Chó',
        categoryId: 1,
        icon: '🐕',
        images: [
            // --- Poodle ---
            {
                url: 'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?w=600',
                breed: 'Poodle Tiny',
                caption: 'Poodle lông xoăn đáng yêu',
                tags: ['poodle', 'nhỏ', 'lông xoăn']
            },
            {
                url: 'https://images.unsplash.com/photo-1616149411340-4c3f7d2c3dcb?w=600',
                breed: 'Poodle',
                caption: 'Poodle trắng tinh khôi',
                tags: ['poodle', 'trắng']
            },
            // --- Corgi ---
            {
                url: 'https://images.unsplash.com/photo-1612536057832-2ff7ead58194?w=600',
                breed: 'Corgi',
                caption: 'Corgi chân ngắn siêu cute',
                tags: ['corgi', 'chân ngắn']
            },
            {
                url: 'https://images.unsplash.com/photo-1554692918-08fa0fdc9db3?w=600',
                breed: 'Corgi',
                caption: 'Corgi mặt cười',
                tags: ['corgi', 'vui vẻ']
            },
            // --- Golden Retriever ---
            {
                url: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=600',
                breed: 'Golden Retriever',
                caption: 'Golden Retriever con',
                tags: ['golden', 'puppy']
            },
            {
                url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600',
                breed: 'Golden Retriever',
                caption: 'Golden Retriever trưởng thành',
                tags: ['golden', 'lớn']
            },
            {
                url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600',
                breed: 'Golden Retriever',
                caption: 'Golden đeo nơ đỏ',
                tags: ['golden', 'đáng yêu']
            },
            // --- Husky ---
            {
                url: 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=600',
                breed: 'Husky Siberian',
                caption: 'Husky mắt xanh',
                tags: ['husky', 'mắt xanh']
            },
            {
                url: 'https://images.unsplash.com/photo-1547407139-3c921a66005c?w=600',
                breed: 'Husky Siberian',
                caption: 'Husky trong tuyết',
                tags: ['husky', 'tuyết']
            },
            // --- Shiba Inu ---
            {
                url: 'https://images.unsplash.com/photo-1546238232-20216dec9f72?w=600',
                breed: 'Shiba Inu',
                caption: 'Shiba Inu nụ cười dễ thương',
                tags: ['shiba', 'nhật bản']
            },
            // --- Phốc Sóc (Pomeranian) ---
            {
                url: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=600',
                breed: 'Pomeranian',
                caption: 'Phốc Sóc lông bông',
                tags: ['pomeranian', 'nhỏ', 'bông']
            },
            // --- Beagle ---
            {
                url: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=600',
                breed: 'Beagle',
                caption: 'Beagle tai dài đáng yêu',
                tags: ['beagle', 'tai dài']
            },
            // --- Chihuahua ---
            {
                url: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=600',
                breed: 'Chihuahua',
                caption: 'Chihuahua siêu nhỏ',
                tags: ['chihuahua', 'siêu nhỏ']
            },
            // --- Samoyed ---
            {
                url: 'https://images.unsplash.com/photo-1529429617124-95b109e86bb8?w=600',
                breed: 'Samoyed',
                caption: 'Samoyed trắng như bông',
                tags: ['samoyed', 'trắng']
            },
            // --- Ảnh chung ---
            {
                url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600',
                breed: 'Mixed',
                caption: 'Hai chú chó chạy trên bãi biển',
                tags: ['chung', 'bãi biển']
            },
            {
                url: 'https://images.unsplash.com/photo-1477884213360-7e9d7dcc8f9b?w=600',
                breed: 'Mixed',
                caption: 'Chó con trong giỏ hoa',
                tags: ['chung', 'puppy']
            },
        ]
    },

    // =============================================
    // 🐱 MÈO (category_id = 2)
    // =============================================
    meo: {
        categoryName: 'Mèo',
        categoryId: 2,
        icon: '🐱',
        images: [
            // --- Munchkin ---
            {
                url: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600',
                breed: 'Munchkin',
                caption: 'Mèo Munchkin chân ngắn',
                tags: ['munchkin', 'chân ngắn']
            },
            // --- British Shorthair ---
            {
                url: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600',
                breed: 'British Shorthair',
                caption: 'Mèo Anh lông ngắn',
                tags: ['british', 'lông ngắn']
            },
            {
                url: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=600',
                breed: 'British Shorthair',
                caption: 'Mèo Anh mắt vàng',
                tags: ['british', 'mắt vàng']
            },
            // --- Scottish Fold ---
            {
                url: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=600',
                breed: 'Scottish Fold',
                caption: 'Scottish Fold tai cụp',
                tags: ['scottish', 'tai cụp']
            },
            // --- Persian ---
            {
                url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600',
                breed: 'Persian',
                caption: 'Mèo Ba Tư mắt cam',
                tags: ['persian', 'lông dài']
            },
            // --- Ragdoll ---
            {
                url: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=600',
                breed: 'Ragdoll',
                caption: 'Mèo Ragdoll mắt xanh',
                tags: ['ragdoll', 'mắt xanh']
            },
            // --- Tabby ---
            {
                url: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=600',
                breed: 'Tabby',
                caption: 'Mèo Tabby vằn đẹp',
                tags: ['tabby', 'vằn']
            },
            // --- Siamese ---
            {
                url: 'https://images.unsplash.com/photo-1561948955-570b270e7c36?w=600',
                breed: 'Siamese',
                caption: 'Mèo Xiêm mắt xanh biếc',
                tags: ['siamese', 'xiêm']
            },
            // --- Maine Coon ---
            {
                url: 'https://images.unsplash.com/photo-1615497001839-b0a0eac3274c?w=600',
                breed: 'Maine Coon',
                caption: 'Maine Coon khổng lồ',
                tags: ['maine coon', 'lớn']
            },
            // --- Mèo chung ---
            {
                url: 'https://images.unsplash.com/photo-1478098711619-5ab0b478d6e6?w=600',
                breed: 'Mixed',
                caption: 'Mèo con nằm ngủ',
                tags: ['chung', 'kitten']
            },
            {
                url: 'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?w=600',
                breed: 'Mixed',
                caption: 'Mèo trắng dễ thương',
                tags: ['chung', 'trắng']
            },
        ]
    },

    // =============================================
    // 🐹 HAMSTER (category_id = 3)
    // =============================================
    hamster: {
        categoryName: 'Hamster',
        categoryId: 3,
        icon: '🐹',
        images: [
            {
                url: 'https://images.unsplash.com/photo-1425082661507-bff71ae84a3c?w=600',
                breed: 'Winter White',
                caption: 'Hamster Winter White trắng tinh',
                tags: ['winter white', 'trắng']
            },
            {
                url: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=600',
                breed: 'Roborovski',
                caption: 'Hamster Robo siêu nhỏ',
                tags: ['roborovski', 'nhỏ']
            },
            {
                url: 'https://images.unsplash.com/photo-1452721226468-f95fb66ebf83?w=600',
                breed: 'Syrian',
                caption: 'Hamster Syrian lông vàng',
                tags: ['syrian', 'lông vàng']
            },
            {
                url: 'https://images.unsplash.com/photo-1535241749838-299277c6fc91?w=600',
                breed: 'Campbell',
                caption: 'Hamster Campbell đáng yêu',
                tags: ['campbell']
            },
            {
                url: 'https://images.unsplash.com/photo-1615497001839-b0a0eac3274c?w=600',
                breed: 'Winter White',
                caption: 'Hamster đang ăn hạt',
                tags: ['winter white', 'ăn']
            },
        ]
    },

    // =============================================
    // 🐰 THỎ (category_id = 4)
    // =============================================
    tho: {
        categoryName: 'Thỏ',
        categoryId: 4,
        icon: '🐰',
        images: [
            {
                url: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600',
                breed: 'Holland Lop',
                caption: 'Thỏ Holland Lop tai cụp',
                tags: ['holland lop', 'tai cụp']
            },
            {
                url: 'https://images.unsplash.com/photo-1452857297128-d9c29adba80b?w=600',
                breed: 'Netherland Dwarf',
                caption: 'Thỏ lùn Hà Lan',
                tags: ['netherland dwarf', 'lùn']
            },
            {
                url: 'https://images.unsplash.com/photo-1573316364756-33b0113e820b?w=600',
                breed: 'Angora',
                caption: 'Thỏ Angora lông xù',
                tags: ['angora', 'lông xù']
            },
            {
                url: 'https://images.unsplash.com/photo-1535241749838-299277c6fc91?w=600',
                breed: 'Mini Rex',
                caption: 'Thỏ Mini Rex lông ngắn',
                tags: ['mini rex', 'lông ngắn']
            },
            {
                url: 'https://images.unsplash.com/photo-1518882174711-1de40238921a?w=600',
                breed: 'Lionhead',
                caption: 'Thỏ Sư Tử bờm xù',
                tags: ['lionhead', 'sư tử']
            },
        ]
    },

    // =============================================
    // 🦜 VẸT (category_id = 5)
    // =============================================
    vet: {
        categoryName: 'Vẹt',
        categoryId: 5,
        icon: '🦜',
        images: [
            {
                url: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600',
                breed: 'Macaw',
                caption: 'Vẹt Macaw xanh đỏ',
                tags: ['macaw', 'lớn']
            },
            {
                url: 'https://images.unsplash.com/photo-1544923408-75c5cef46f14?w=600',
                breed: 'Cockatiel',
                caption: 'Vẹt Cockatiel má hồng',
                tags: ['cockatiel', 'má hồng']
            },
            {
                url: 'https://images.unsplash.com/photo-1503594384566-461fe158e797?w=600',
                breed: 'Alexandrine',
                caption: 'Vẹt Alexandrine xanh lục',
                tags: ['alexandrine', 'xanh']
            },
            {
                url: 'https://images.unsplash.com/photo-1517518005891-40e5e7a2ca49?w=600',
                breed: 'Sun Conure',
                caption: 'Vẹt Sun Conure vàng rực',
                tags: ['sun conure', 'vàng']
            },
            {
                url: 'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=600',
                breed: 'Budgerigar',
                caption: 'Vẹt Yến Phụng xanh',
                tags: ['budgie', 'nhỏ']
            },
            {
                url: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=600',
                breed: 'Lovebird',
                caption: 'Cặp vẹt Lovebird',
                tags: ['lovebird', 'cặp đôi']
            },
        ]
    }
};

// =============================================
// HÀM TIỆN ÍCH
// =============================================

/**
 * Lấy tất cả ảnh (gộp tất cả danh mục)
 */
const getAllImages = () => {
    const all = [];
    Object.values(petImages).forEach(category => {
        category.images.forEach(img => {
            all.push({
                ...img,
                categoryId: category.categoryId,
                categoryName: category.categoryName
            });
        });
    });
    return all;
};

/**
 * Lấy ảnh theo danh mục
 * @param {string} categoryKey - key danh mục (cho/meo/hamster/tho/vet)
 */
const getImagesByCategory = (categoryKey) => {
    return petImages[categoryKey]?.images || [];
};

/**
 * Lấy ảnh ngẫu nhiên từ 1 danh mục
 * @param {string} categoryKey - key danh mục
 * @param {number} count - số ảnh cần lấy
 */
const getRandomImages = (categoryKey, count = 1) => {
    const images = getImagesByCategory(categoryKey);
    const shuffled = [...images].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};

/**
 * Tìm ảnh theo giống loài
 * @param {string} breed - tên giống
 */
const findByBreed = (breed) => {
    const all = getAllImages();
    return all.filter(img => 
        img.breed.toLowerCase().includes(breed.toLowerCase())
    );
};

/**
 * Lấy tổng số ảnh
 */
const getTotalCount = () => {
    return getAllImages().length;
};

module.exports = {
    petImages,
    getAllImages,
    getImagesByCategory,
    getRandomImages,
    findByBreed,
    getTotalCount
};
