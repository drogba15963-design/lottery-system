// สถานะหวย
export const LOTTERY_STATUS = {
  ACTIVE: 'active',
  CLOSED: 'closed',
  PAST: 'past'
} as const;

// ประเภทหวย
export const LOTTERY_TYPES = {
  LAOS: 'laos',
  STOCK: 'stock',
  STOCK_VIP: 'stock-vip',
  INTERNATIONAL: 'international',
  THAI: 'thai'
} as const;

// สถานะการเดิมพัน
export const BET_STATUS = {
  PENDING: 'pending',
  WON: 'won',
  LOST: 'lost'
} as const;

// สถานะบิล
export const BILL_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  CANCELLED: 'cancelled'
} as const;

// บทบาทผู้ใช้
export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  AGENT: 'agent'
} as const;

// สีของหมวดหมู่หวย
export const CATEGORY_COLORS = {
  [LOTTERY_TYPES.LAOS]: '#4CAF50',
  [LOTTERY_TYPES.STOCK]: '#2196F3',
  [LOTTERY_TYPES.STOCK_VIP]: '#F44336',
  [LOTTERY_TYPES.INTERNATIONAL]: '#9C27B0',
  [LOTTERY_TYPES.THAI]: '#4CAF50'
} as const;

// ชื่อหมวดหมู่หวย
export const CATEGORY_NAMES = {
  [LOTTERY_TYPES.LAOS]: 'หวยลาว',
  [LOTTERY_TYPES.STOCK]: 'หวยหุ้น',
  [LOTTERY_TYPES.STOCK_VIP]: 'หวยหุ้น VIP',
  [LOTTERY_TYPES.INTERNATIONAL]: 'หวยต่างประเทศ',
  [LOTTERY_TYPES.THAI]: 'หวยไทย'
} as const;

// ประเทศและธง
export const COUNTRIES = {
  LAOS: { name: 'Laos', flag: '🇱🇦' },
  JAPAN: { name: 'Japan', flag: '🇯🇵' },
  CHINA: { name: 'China', flag: '🇨🇳' },
  HONG_KONG: { name: 'Hong Kong', flag: '🇭🇰' },
  SINGAPORE: { name: 'Singapore', flag: '🇸🇬' },
  THAILAND: { name: 'Thailand', flag: '🇹🇭' },
  UK: { name: 'UK', flag: '🇬🇧' },
  INDIA: { name: 'India', flag: '🇮🇳' },
  GERMANY: { name: 'Germany', flag: '🇩🇪' },
  RUSSIA: { name: 'Russia', flag: '🇷🇺' },
  USA: { name: 'USA', flag: '🇺🇸' },
  TAIWAN: { name: 'Taiwan', flag: '🇹🇼' },
  KOREA: { name: 'Korea', flag: '🇰🇷' },
  VIETNAM: { name: 'Vietnam', flag: '🇻🇳' }
} as const;

// การตั้งค่าเวลา
export const TIME_SETTINGS = {
  CUTOFF_BUFFER_MINUTES: 5, // เวลาตัดยอดก่อนเวลาออก
  CLOSED_BUFFER_HOURS: 1,   // เวลาที่ถือว่าปิดรับหลังตัดยอด
  UPDATE_INTERVAL_MS: 1000  // อัปเดตทุก 1 วินาที
} as const;

// การตั้งค่าการคำนวณ
export const CALCULATION_SETTINGS = {
  DEFAULT_WIN_RATE: 0.3,    // อัตราการชนะเริ่มต้น 30%
  DEFAULT_LOSS_RATE: 0.7,   // อัตราการแพ้เริ่มต้น 70%
  MIN_BET_AMOUNT: 1,        // จำนวนเงินเดิมพันขั้นต่ำ
  MAX_BET_AMOUNT: 100000    // จำนวนเงินเดิมพันสูงสุด
} as const;
