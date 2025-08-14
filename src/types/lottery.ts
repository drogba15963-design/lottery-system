export interface LotteryEvent {
  id: string;
  title: string;
  date: string;
  drawTime: string;
  cutOffTime: string;
  status: 'active' | 'closed' | 'past';
  category: LotteryCategory;
  country: string;
  flag: string;
  countdown?: string;
  results?: LotteryResult;
}

export interface LotteryResult {
  numbers: string[];
  specialNumbers?: string[];
  timestamp: string;
  enteredBy: string;
}

export interface LotteryCategory {
  id: string;
  name: string;
  color: string;
  events: LotteryEvent[];
}

export interface Bet {
  id: string;
  eventId: string;
  userId: string;
  numbers: string[];
  amount: number;
  timestamp: string;
  status: 'pending' | 'won' | 'lost';
}

export interface WinLossSummary {
  eventId: string;
  totalBets: number;
  totalAmount: number;
  winningAmount: number;
  lossAmount: number;
  netProfit: number;
}

export interface User {
  id: string;
  username: string;
  role: 'admin' | 'user' | 'agent';
  balance: number;
}

export interface Bill {
  id: string;
  userId: string;
  eventId: string;
  betId: string;
  amount: number;
  timestamp: string;
  status: 'pending' | 'paid' | 'cancelled';
}
