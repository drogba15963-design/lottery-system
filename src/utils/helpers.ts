// ฟังก์ชันสำหรับการจัดรูปแบบวันที่
export const formatDate = (date: string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('th-TH', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
};

// ฟังก์ชันสำหรับการจัดรูปแบบเวลา
export const formatTime = (time: string): string => {
  const d = new Date(time);
  return d.toLocaleTimeString('th-TH', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};

// ฟังก์ชันสำหรับการคำนวณเวลาที่เหลือ
export const calculateTimeRemaining = (endTime: string): string => {
  const now = new Date().getTime();
  const end = new Date(endTime).getTime();
  const diff = end - now;

  if (diff <= 0) {
    return '00:00:00:00';
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return `${days.toString().padStart(2, '0')}:${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

// ฟังก์ชันสำหรับการตรวจสอบสถานะหวย
export const getLotteryStatus = (cutOffTime: string): 'active' | 'closed' | 'past' => {
  const now = new Date().getTime();
  const cutOff = new Date(cutOffTime).getTime();
  
  if (now < cutOff) {
    return 'active';
  } else if (now < cutOff + (1000 * 60 * 60)) { // 1 ชั่วโมงหลังตัดยอด
    return 'closed';
  } else {
    return 'past';
  }
};

// ฟังก์ชันสำหรับการจัดรูปแบบตัวเลข
export const formatNumber = (num: number): string => {
  return num.toLocaleString('th-TH');
};

// ฟังก์ชันสำหรับการจัดรูปแบบเงิน
export const formatCurrency = (amount: number): string => {
  return `฿${amount.toLocaleString('th-TH')}`;
};

// ฟังก์ชันสำหรับการสุ่มเลขหวย (สำหรับการทดสอบ)
export const generateRandomNumbers = (count: number, min: number = 0, max: number = 999): string[] => {
  const numbers: string[] = [];
  for (let i = 0; i < count; i++) {
    const num = Math.floor(Math.random() * (max - min + 1)) + min;
    numbers.push(num.toString().padStart(3, '0'));
  }
  return numbers;
};
