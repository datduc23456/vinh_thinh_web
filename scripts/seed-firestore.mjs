import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const __dirname = dirname(fileURLToPath(import.meta.url));
const configPath = join(__dirname, 'firebase-config.json');

if (!existsSync(configPath)) {
  console.error('Thiếu scripts/firebase-config.json');
  console.error('Sao chép scripts/firebase-config.example.json và điền thông tin Firebase.');
  process.exit(1);
}

const firebaseConfig = JSON.parse(readFileSync(configPath, 'utf8'));
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const products = [
  {
    id: '1',
    data: {
      name: 'MacBook Pro 14" M3 Pro',
      brand: 'Apple',
      category: 'laptop',
      price: 42990000,
      originalPrice: 45990000,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop',
      specs: ['Apple M3 Pro', '18GB RAM', '512GB SSD', '14.2" Liquid Retina XDR'],
      description: 'MacBook Pro 14 inch với chip M3 Pro mạnh mẽ, màn hình XDR sắc nét.',
      rating: 4.9,
      reviewCount: 128,
      stock: 15,
      badge: 'Bán chạy',
    },
  },
  {
    id: '2',
    data: {
      name: 'ASUS ROG Strix G16',
      brand: 'ASUS',
      category: 'laptop',
      price: 32990000,
      originalPrice: 35990000,
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&h=400&fit=crop',
      specs: ['Intel Core i7-13650HX', '16GB DDR5', 'RTX 4060 8GB', '16" 165Hz QHD'],
      description: 'Laptop gaming cao cấp với card đồ họa RTX 4060.',
      rating: 4.7,
      reviewCount: 89,
      stock: 22,
      badge: 'Hot',
    },
  },
  {
    id: '3',
    data: {
      name: 'Dell XPS 15 9530',
      brand: 'Dell',
      category: 'laptop',
      price: 38990000,
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&h=400&fit=crop',
      specs: ['Intel Core i7-13700H', '32GB RAM', '1TB SSD', '15.6" OLED 3.5K'],
      description: 'Ultrabook cao cấp với màn hình OLED tuyệt đẹp.',
      rating: 4.8,
      reviewCount: 64,
      stock: 10,
    },
  },
  {
    id: '4',
    data: {
      name: 'Lenovo Legion Tower 7i',
      brand: 'Lenovo',
      category: 'desktop',
      price: 45990000,
      originalPrice: 49990000,
      image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9ea?w=600&h=400&fit=crop',
      specs: ['Intel Core i9-13900KF', '32GB DDR5', 'RTX 4070 Ti', '1TB NVMe SSD'],
      description: 'PC gaming đỉnh cao với RTX 4070 Ti.',
      rating: 4.8,
      reviewCount: 45,
      stock: 8,
      badge: 'Mới',
    },
  },
  {
    id: '5',
    data: {
      name: 'HP Pavilion Desktop TG01',
      brand: 'HP',
      category: 'desktop',
      price: 15990000,
      image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ed?w=600&h=400&fit=crop',
      specs: ['Intel Core i5-13400', '16GB RAM', '512GB SSD', 'Intel UHD 730'],
      description: 'PC văn phòng giá tốt, hiệu năng ổn định.',
      rating: 4.5,
      reviewCount: 112,
      stock: 30,
    },
  },
  {
    id: '6',
    data: {
      name: 'MSI Aegis RS 13NUC',
      brand: 'MSI',
      category: 'desktop',
      price: 52990000,
      image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&h=400&fit=crop',
      specs: ['Intel Core i7-13700F', '32GB DDR5', 'RTX 4080', '2TB NVMe SSD'],
      description: 'Dòng PC gaming MSI cao cấp.',
      rating: 4.9,
      reviewCount: 31,
      stock: 5,
      badge: 'Cao cấp',
    },
  },
  {
    id: '7',
    data: {
      name: 'Samsung Odyssey G7 32"',
      brand: 'Samsung',
      category: 'monitor',
      price: 12990000,
      originalPrice: 14990000,
      image: 'https://images.unsplash.com/photo-1527443220154-e1516756e2db?w=600&h=400&fit=crop',
      specs: ['32" QHD 2560x1440', '240Hz', '1ms GtG', 'Curved 1000R'],
      description: 'Màn hình gaming cong 240Hz siêu mượt.',
      rating: 4.7,
      reviewCount: 78,
      stock: 18,
    },
  },
  {
    id: '8',
    data: {
      name: 'LG UltraFine 27" 5K',
      brand: 'LG',
      category: 'monitor',
      price: 18990000,
      image: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=600&h=400&fit=crop',
      specs: ['27" 5K 5120x2880', 'IPS', '99% DCI-P3', 'Thunderbolt 4'],
      description: 'Màn hình 5K chuyên nghiệp cho designer.',
      rating: 4.8,
      reviewCount: 52,
      stock: 12,
    },
  },
  {
    id: '9',
    data: {
      name: 'Logitech MX Master 3S',
      brand: 'Logitech',
      category: 'accessory',
      price: 2490000,
      originalPrice: 2790000,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=400&fit=crop',
      specs: ['8000 DPI', 'Silent Click', 'USB-C sạc nhanh', 'Kết nối đa thiết bị'],
      description: 'Chuột không dây cao cấp cho dân văn phòng.',
      rating: 4.9,
      reviewCount: 234,
      stock: 50,
      badge: 'Bán chạy',
    },
  },
  {
    id: '10',
    data: {
      name: 'Keychron K8 Pro',
      brand: 'Keychron',
      category: 'accessory',
      price: 3290000,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b03add3?w=600&h=400&fit=crop',
      specs: ['TKL 87 phím', 'Gateron Pro Red', 'Hot-swappable', 'Bluetooth 5.1'],
      description: 'Bàn phím cơ TKL đa nền tảng.',
      rating: 4.7,
      reviewCount: 167,
      stock: 35,
    },
  },
  {
    id: '11',
    data: {
      name: 'Sony WH-1000XM5',
      brand: 'Sony',
      category: 'accessory',
      price: 7490000,
      originalPrice: 8490000,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop',
      specs: ['ANC hàng đầu', '30 giờ pin', 'LDAC Hi-Res', 'Multipoint 2 thiết bị'],
      description: 'Tai nghe chống ồn tốt nhất phân khúc.',
      rating: 4.8,
      reviewCount: 198,
      stock: 25,
    },
  },
  {
    id: '12',
    data: {
      name: 'Samsung T7 Shield 2TB',
      brand: 'Samsung',
      category: 'accessory',
      price: 4590000,
      image: 'https://images.unsplash.com/photo-1597872200963-2b35d2191a8?w=600&h=400&fit=crop',
      specs: ['2TB dung lượng', '1050 MB/s đọc', 'Chống nước IP65', 'USB 3.2 Gen2'],
      description: 'Ổ cứng SSD di động bền bỉ, tốc độ cao.',
      rating: 4.6,
      reviewCount: 143,
      stock: 40,
    },
  },
];

async function seed() {
  console.log('Đang seed Firestore collection "products"...');

  for (const { id, data } of products) {
    await setDoc(doc(db, 'products', id), data);
    console.log(`  ✓ ${id}: ${data.name}`);
  }

  console.log(`\nHoàn tất! Đã thêm ${products.length} sản phẩm.`);
  console.log('Lưu ý: Tạm thời mở quyền write trong firestore.rules nếu seed bị từ chối.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed thất bại:', err.message);
  process.exit(1);
});
