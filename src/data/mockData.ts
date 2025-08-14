import { Bet, User, Bill, WinLossSummary } from '../types/lottery';

// ข้อมูลจำลองสำหรับผู้ใช้
export const mockUsers: User[] = [
  {
    id: 'user1',
    username: 'demo01',
    role: 'admin',
    balance: 10000
  },
  {
    id: 'user2',
    username: 'user001',
    role: 'user',
    balance: 5000
  },
  {
    id: 'user3',
    username: 'agent001',
    role: 'agent',
    balance: 15000
  }
];

// ข้อมูลจำลองสำหรับการเดิมพัน
export const mockBets: Bet[] = [
  {
    id: 'bet1',
    eventId: 'laos-extra',
    userId: 'user2',
    numbers: ['123', '456', '789'],
    amount: 100,
    timestamp: '2025-08-15 09:15:00',
    status: 'pending'
  },
  {
    id: 'bet2',
    eventId: 'laos-extra',
    userId: 'user3',
    numbers: ['123', '999', '888'],
    amount: 200,
    timestamp: '2025-08-15 09:10:00',
    status: 'pending'
  },
  {
    id: 'bet3',
    eventId: 'laos-tv',
    userId: 'user2',
    numbers: ['111', '222', '333'],
    amount: 150,
    timestamp: '2025-08-15 10:15:00',
    status: 'pending'
  },
  {
    id: 'bet4',
    eventId: 'nikkei-morning',
    userId: 'user3',
    numbers: ['001', '002', '003'],
    amount: 300,
    timestamp: '2025-08-15 08:45:00',
    status: 'pending'
  }
];

// ข้อมูลจำลองสำหรับบิล
export const mockBills: Bill[] = [
  {
    id: 'bill1',
    userId: 'user2',
    eventId: 'laos-extra',
    betId: 'bet1',
    amount: 100,
    timestamp: '2025-08-15 09:15:00',
    status: 'pending'
  },
  {
    id: 'bill2',
    userId: 'user3',
    eventId: 'laos-extra',
    betId: 'bet2',
    amount: 200,
    timestamp: '2025-08-15 09:10:00',
    status: 'pending'
  },
  {
    id: 'bill3',
    userId: 'user2',
    eventId: 'laos-tv',
    betId: 'bet3',
    amount: 150,
    timestamp: '2025-08-15 10:15:00',
    status: 'pending'
  },
  {
    id: 'bill4',
    userId: 'user3',
    eventId: 'nikkei-morning',
    betId: 'bet4',
    amount: 300,
    timestamp: '2025-08-15 08:45:00',
    status: 'pending'
  }
];

// ข้อมูลจำลองสำหรับสรุปยอดแพ้ชนะ
export const mockWinLossSummaries: WinLossSummary[] = [
  {
    eventId: 'laos-extra',
    totalBets: 2,
    totalAmount: 300,
    winningAmount: 90,
    lossAmount: 210,
    netProfit: -120
  },
  {
    eventId: 'laos-tv',
    totalBets: 1,
    totalAmount: 150,
    winningAmount: 45,
    lossAmount: 105,
    netProfit: -60
  },
  {
    eventId: 'nikkei-morning',
    totalBets: 1,
    totalAmount: 300,
    winningAmount: 90,
    lossAmount: 210,
    netProfit: -120
  }
];

// ฟังก์ชันสำหรับการสร้างข้อมูลจำลองใหม่
export const generateMockBet = (eventId: string, userId: string): Bet => {
  const randomNumbers = Array.from({ length: 3 }, () => 
    Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  );
  
  return {
    id: `bet_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    eventId,
    userId,
    numbers: randomNumbers,
    amount: Math.floor(Math.random() * 500) + 50,
    timestamp: new Date().toISOString(),
    status: 'pending'
  };
};

export const generateMockBill = (bet: Bet): Bill => {
  return {
    id: `bill_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    userId: bet.userId,
    eventId: bet.eventId,
    betId: bet.id,
    amount: bet.amount,
    timestamp: bet.timestamp,
    status: 'pending'
  };
};
