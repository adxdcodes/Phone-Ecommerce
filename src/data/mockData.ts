export interface Phone {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  storage: string;
  ram: string;
  display: string;
  camera: string;
  battery: string;
  processor: string;
  availability: 'in-stock' | 'limited' | 'out-of-stock';
  isNew?: boolean;
  isFeatured?: boolean;
  hasOffer?: boolean;
  offerPercentage?: number;
  description: string;
  highlights: string[];
  specs: {
    category: string;
    items: { label: string; value: string }[];
  }[];
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  phoneCount: number;
}

export const brands: Brand[] = [
  { id: 'apple', name: 'Apple', logo: '🍎', phoneCount: 12 },
  { id: 'samsung', name: 'Samsung', logo: '📱', phoneCount: 18 },
  { id: 'google', name: 'Google', logo: '🔍', phoneCount: 6 },
  { id: 'oneplus', name: 'OnePlus', logo: '➕', phoneCount: 8 },
  { id: 'xiaomi', name: 'Xiaomi', logo: '🔶', phoneCount: 15 },
  { id: 'sony', name: 'Sony', logo: '🎵', phoneCount: 5 },
];

export const phones: Phone[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    brand: 'apple',
    price: 1199,
    originalPrice: 1299,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&auto=format&fit=crop&q=60',
    ],
    storage: '256GB',
    ram: '8GB',
    display: '6.7" Super Retina XDR',
    camera: '48MP Main + 12MP Ultra Wide',
    battery: '4422 mAh',
    processor: 'A17 Pro',
    availability: 'in-stock',
    isNew: true,
    isFeatured: true,
    hasOffer: true,
    offerPercentage: 8,
    description: 'iPhone 15 Pro Max. Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.',
    highlights: [
      'Titanium design with textured matte glass back',
      'A17 Pro chip with 6-core GPU',
      '5x Optical zoom with tetraprism design',
      'Action button for instant access to features',
    ],
    specs: [
      {
        category: 'Display',
        items: [
          { label: 'Size', value: '6.7 inches' },
          { label: 'Resolution', value: '2796 x 1290 pixels' },
          { label: 'Technology', value: 'Super Retina XDR OLED' },
          { label: 'Refresh Rate', value: '120Hz ProMotion' },
        ],
      },
      {
        category: 'Performance',
        items: [
          { label: 'Chipset', value: 'Apple A17 Pro' },
          { label: 'RAM', value: '8GB' },
          { label: 'Storage', value: '256GB / 512GB / 1TB' },
        ],
      },
    ],
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'samsung',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&auto=format&fit=crop&q=60',
    ],
    storage: '512GB',
    ram: '12GB',
    display: '6.8" Dynamic AMOLED 2X',
    camera: '200MP Main + 12MP Ultra Wide',
    battery: '5000 mAh',
    processor: 'Snapdragon 8 Gen 3',
    availability: 'in-stock',
    isFeatured: true,
    description: 'The most powerful Galaxy yet. With Galaxy AI, your phone becomes a creative powerhouse and a productivity partner.',
    highlights: [
      'Galaxy AI for intelligent assistance',
      '200MP camera with advanced nightography',
      'Built-in S Pen for precise control',
      'Titanium frame for ultimate durability',
    ],
    specs: [
      {
        category: 'Display',
        items: [
          { label: 'Size', value: '6.8 inches' },
          { label: 'Resolution', value: '3120 x 1440 pixels' },
          { label: 'Technology', value: 'Dynamic AMOLED 2X' },
        ],
      },
    ],
  },
  {
    id: '3',
    name: 'Google Pixel 8 Pro',
    brand: 'google',
    price: 999,
    originalPrice: 1099,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=60',
    ],
    storage: '128GB',
    ram: '12GB',
    display: '6.7" LTPO OLED',
    camera: '50MP Main + 48MP Ultra Wide',
    battery: '5050 mAh',
    processor: 'Google Tensor G3',
    availability: 'limited',
    hasOffer: true,
    offerPercentage: 9,
    description: 'The best of Google AI, now in a phone. Magic Eraser, Photo Unblur, and more AI features that feel like magic.',
    highlights: [
      'Google Tensor G3 with advanced AI',
      'Best Pixel camera ever',
      '7 years of OS and security updates',
      'Magic Eraser and Photo Unblur',
    ],
    specs: [],
  },
  {
    id: '4',
    name: 'OnePlus 12',
    brand: 'oneplus',
    price: 799,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=60',
    ],
    storage: '256GB',
    ram: '16GB',
    display: '6.82" LTPO AMOLED',
    camera: '50MP Main + 48MP Ultra Wide',
    battery: '5400 mAh',
    processor: 'Snapdragon 8 Gen 3',
    availability: 'in-stock',
    isNew: true,
    description: 'Never Settle. The OnePlus 12 delivers flagship performance with 100W fast charging.',
    highlights: [
      '100W SUPERVOOC charging',
      'Hasselblad Camera for Mobile',
      '16GB RAM for ultimate multitasking',
      'Aqua Touch technology',
    ],
    specs: [],
  },
  {
    id: '5',
    name: 'Xiaomi 14 Ultra',
    brand: 'xiaomi',
    price: 1099,
    image: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&auto=format&fit=crop&q=60',
    ],
    storage: '512GB',
    ram: '16GB',
    display: '6.73" LTPO AMOLED',
    camera: '50MP Quad Camera',
    battery: '5300 mAh',
    processor: 'Snapdragon 8 Gen 3',
    availability: 'in-stock',
    isFeatured: true,
    description: 'Co-engineered with Leica. Photography elevated to new heights.',
    highlights: [
      'Leica Summilux lens system',
      'Professional photography modes',
      '90W HyperCharge',
      'IP68 water resistance',
    ],
    specs: [],
  },
  {
    id: '6',
    name: 'Sony Xperia 1 V',
    brand: 'sony',
    price: 1399,
    image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=800&auto=format&fit=crop&q=60',
    ],
    storage: '256GB',
    ram: '12GB',
    display: '6.5" 4K HDR OLED',
    camera: '48MP + 12MP + 12MP',
    battery: '5000 mAh',
    processor: 'Snapdragon 8 Gen 2',
    availability: 'out-of-stock',
    description: 'Crafted by Sony. Professional-grade camera technology in your pocket.',
    highlights: [
      '4K HDR OLED display at 120Hz',
      'Real-time Eye AF for humans and animals',
      '3.5mm headphone jack',
      'Gaming enhancement features',
    ],
    specs: [],
  },
  {
    id: '7',
    name: 'iPhone 15',
    brand: 'apple',
    price: 799,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&auto=format&fit=crop&q=60',
    ],
    storage: '128GB',
    ram: '6GB',
    display: '6.1" Super Retina XDR',
    camera: '48MP Main + 12MP Ultra Wide',
    battery: '3349 mAh',
    processor: 'A16 Bionic',
    availability: 'in-stock',
    isNew: true,
    description: 'iPhone 15 features Dynamic Island, a 48MP camera, and USB-C.',
    highlights: [
      'Dynamic Island',
      '48MP main camera',
      'USB-C connector',
      'Ceramic Shield front',
    ],
    specs: [],
  },
  {
    id: '8',
    name: 'Samsung Galaxy Z Fold 5',
    brand: 'samsung',
    price: 1799,
    originalPrice: 1899,
    image: 'https://images.unsplash.com/photo-1628744448839-03b3db9f04ba?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1628744448839-03b3db9f04ba?w=800&auto=format&fit=crop&q=60',
    ],
    storage: '512GB',
    ram: '12GB',
    display: '7.6" Dynamic AMOLED 2X',
    camera: '50MP + 12MP + 10MP',
    battery: '4400 mAh',
    processor: 'Snapdragon 8 Gen 2',
    availability: 'limited',
    hasOffer: true,
    offerPercentage: 5,
    description: 'Unfold your world. The ultimate foldable experience.',
    highlights: [
      'Flex Mode for hands-free viewing',
      'Slimmer hinge design',
      'PC-like multitasking',
      'IPX8 water resistance',
    ],
    specs: [],
  },
];

export const getPhonesByBrand = (brandId: string) => {
  return phones.filter(phone => phone.brand === brandId);
};

export const getFeaturedPhones = () => {
  return phones.filter(phone => phone.isFeatured);
};

export const getNewArrivals = () => {
  return phones.filter(phone => phone.isNew);
};

export const getPhoneWithOffers = () => {
  return phones.filter(phone => phone.hasOffer);
};

export const getPhoneById = (id: string) => {
  return phones.find(phone => phone.id === id);
};

export const getBrandById = (id: string) => {
  return brands.find(brand => brand.id === id);
};
