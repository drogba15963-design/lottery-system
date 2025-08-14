import { LotteryCategory, LotteryEvent } from '../types/lottery';

export const lotteryCategories: LotteryCategory[] = [
  {
    id: 'laos',
    name: 'หวยลาว',
    color: '#4CAF50',
    events: [
      {
        id: 'laos-extra',
        title: 'หวยลาว Extra',
        date: '2025-08-15',
        drawTime: '2025-08-15 09:25:00',
        cutOffTime: '2025-08-15 09:20:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Laos',
        flag: '🇱🇦',
        countdown: '00:04:52:41'
      },
      {
        id: 'laos-tv',
        title: 'หวยลาว TV',
        date: '2025-08-15',
        drawTime: '2025-08-15 10:25:00',
        cutOffTime: '2025-08-15 10:20:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Laos',
        flag: '🇱🇦',
        countdown: '01:04:52:41'
      },
      {
        id: 'laos-hd',
        title: 'หวยลาว HD',
        date: '2025-08-15',
        drawTime: '2025-08-15 11:25:00',
        cutOffTime: '2025-08-15 11:20:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Laos',
        flag: '🇱🇦',
        countdown: '02:04:52:41'
      },
      {
        id: 'laos-star',
        title: 'หวยลาวสตาร์',
        date: '2025-08-15',
        drawTime: '2025-08-15 12:25:00',
        cutOffTime: '2025-08-15 12:20:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Laos',
        flag: '🇱🇦',
        countdown: '03:04:52:41'
      },
      {
        id: 'laos-samakki',
        title: 'หวยลาวสามัคคี',
        date: '2025-08-15',
        drawTime: '2025-08-15 13:25:00',
        cutOffTime: '2025-08-15 13:20:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Laos',
        flag: '🇱🇦',
        countdown: '04:04:52:41'
      },
      {
        id: 'laos-pattana',
        title: 'หวยลาวพัฒนา',
        date: '2025-08-15',
        drawTime: '2025-08-15 14:25:00',
        cutOffTime: '2025-08-15 14:20:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Laos',
        flag: '🇱🇦',
        countdown: '05:04:52:41'
      },
      {
        id: 'laos-star-closed',
        title: 'หวยลาว STAR',
        date: '2025-08-14',
        drawTime: '2025-08-14 12:25:00',
        cutOffTime: '2025-08-14 12:20:00',
        status: 'past',
        category: {} as LotteryCategory,
        country: 'Laos',
        flag: '🇱🇦'
      }
    ]
  },
  {
    id: 'stock',
    name: 'หวยหุ้น',
    color: '#2196F3',
    events: [
      {
        id: 'nikkei-morning',
        title: 'นิเคอิ รอบเช้า',
        date: '2025-08-15',
        drawTime: '2025-08-15 09:00:00',
        cutOffTime: '2025-08-15 08:55:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Japan',
        flag: '🇯🇵',
        countdown: '00:00:00:00'
      },
      {
        id: 'china-morning',
        title: 'จีน รอบเช้า',
        date: '2025-08-15',
        drawTime: '2025-08-15 09:30:00',
        cutOffTime: '2025-08-15 09:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'China',
        flag: '🇨🇳',
        countdown: '00:00:00:00'
      },
      {
        id: 'hangseng-morning',
        title: 'ฮั่งเส็ง รอบเช้า',
        date: '2025-08-15',
        drawTime: '2025-08-15 10:00:00',
        cutOffTime: '2025-08-15 09:55:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Hong Kong',
        flag: '🇭🇰',
        countdown: '00:00:00:00'
      },
      {
        id: 'singapore-stock',
        title: 'หุ้นสิงคโปร์',
        date: '2025-08-15',
        drawTime: '2025-08-15 10:30:00',
        cutOffTime: '2025-08-15 10:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Singapore',
        flag: '🇸🇬',
        countdown: '00:00:00:00'
      },
      {
        id: 'thai-evening',
        title: 'หุ้นไทยเย็น',
        date: '2025-08-15',
        drawTime: '2025-08-15 16:30:00',
        cutOffTime: '2025-08-15 16:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Thailand',
        flag: '🇹🇭',
        countdown: '00:00:00:00'
      },
      {
        id: 'uk-stock',
        title: 'หุ้นอังกฤษ',
        date: '2025-08-15',
        drawTime: '2025-08-15 15:30:00',
        cutOffTime: '2025-08-15 15:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'UK',
        flag: '🇬🇧',
        countdown: '00:00:00:00'
      },
      {
        id: 'india-stock',
        title: 'หุ้นอินเดีย',
        date: '2025-08-15',
        drawTime: '2025-08-15 14:00:00',
        cutOffTime: '2025-08-15 13:55:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'India',
        flag: '🇮🇳',
        countdown: '00:00:00:00'
      },
      {
        id: 'germany-stock',
        title: 'หุ้นเยอรมัน',
        date: '2025-08-15',
        drawTime: '2025-08-15 14:30:00',
        cutOffTime: '2025-08-15 14:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Germany',
        flag: '🇩🇪',
        countdown: '00:00:00:00'
      },
      {
        id: 'japan-stock',
        title: 'หุ้นญี่ปุ่น',
        date: '2025-08-15',
        drawTime: '2025-08-15 15:00:00',
        cutOffTime: '2025-08-15 14:55:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Japan',
        flag: '🇯🇵',
        countdown: '00:00:00:00'
      },
      {
        id: 'russia-stock',
        title: 'หุ้นรัสเซีย',
        date: '2025-08-15',
        drawTime: '2025-08-15 15:30:00',
        cutOffTime: '2025-08-15 15:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Russia',
        flag: '🇷🇺',
        countdown: '00:00:00:00'
      },
      {
        id: 'dow-jones',
        title: 'หุ้นดาวโจนส์',
        date: '2025-08-14',
        drawTime: '2025-08-14 21:30:00',
        cutOffTime: '2025-08-14 21:25:00',
        status: 'past',
        category: {} as LotteryCategory,
        country: 'USA',
        flag: '🇺🇸'
      }
    ]
  },
  {
    id: 'stock-vip',
    name: 'หวยหุ้น VIP',
    color: '#F44336',
    events: [
      {
        id: 'nikkei-afternoon-vip',
        title: 'นิเคอิ(บ่าย) VIP',
        date: '2025-08-15',
        drawTime: '2025-08-15 13:00:00',
        cutOffTime: '2025-08-15 12:55:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Japan',
        flag: '🇯🇵',
        countdown: '00:00:00:00'
      },
      {
        id: 'china-afternoon-vip',
        title: 'จีน(บ่าย) VIP',
        date: '2025-08-15',
        drawTime: '2025-08-15 13:30:00',
        cutOffTime: '2025-08-15 13:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'China',
        flag: '🇨🇳',
        countdown: '00:00:00:00'
      },
      {
        id: 'hangseng-afternoon-vip',
        title: 'ฮั่งเส็ง(บ่าย) VIP',
        date: '2025-08-15',
        drawTime: '2025-08-15 14:00:00',
        cutOffTime: '2025-08-15 13:55:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Hong Kong',
        flag: '🇭🇰',
        countdown: '00:00:00:00'
      },
      {
        id: 'taiwan-vip',
        title: 'หุ้นไต้หวัน VIP',
        date: '2025-08-15',
        drawTime: '2025-08-15 14:30:00',
        cutOffTime: '2025-08-15 14:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Taiwan',
        flag: '🇹🇼',
        countdown: '00:00:00:00'
      },
      {
        id: 'korea-vip',
        title: 'เกาหลี VIP',
        date: '2025-08-15',
        drawTime: '2025-08-15 15:00:00',
        cutOffTime: '2025-08-15 14:55:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Korea',
        flag: '🇰🇷',
        countdown: '00:00:00:00'
      },
      {
        id: 'dow-jones-vip',
        title: 'หุ้นดาวโจนส์ VIP',
        date: '2025-08-15',
        drawTime: '2025-08-15 21:30:00',
        cutOffTime: '2025-08-15 21:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'USA',
        flag: '🇺🇸',
        countdown: '00:00:00:00'
      },
      {
        id: 'russia-vip',
        title: 'หุ้นรัสเซีย VIP',
        date: '2025-08-15',
        drawTime: '2025-08-15 16:00:00',
        cutOffTime: '2025-08-15 15:55:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Russia',
        flag: '🇷🇺',
        countdown: '00:00:00:00'
      },
      {
        id: 'singapore-vip',
        title: 'หุ้นสิงคโปร์ VIP',
        date: '2025-08-15',
        drawTime: '2025-08-15 16:30:00',
        cutOffTime: '2025-08-15 16:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Singapore',
        flag: '🇸🇬',
        countdown: '00:00:00:00'
      },
      {
        id: 'germany-vip',
        title: 'หุ้นเยอรมัน VIP',
        date: '2025-08-15',
        drawTime: '2025-08-15 17:00:00',
        cutOffTime: '2025-08-15 16:55:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Germany',
        flag: '🇩🇪',
        countdown: '00:00:00:00'
      },
      {
        id: 'india-vip',
        title: 'หุ้นอินเดีย VIP',
        date: '2025-08-15',
        drawTime: '2025-08-15 17:30:00',
        cutOffTime: '2025-08-15 17:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'India',
        flag: '🇮🇳',
        countdown: '00:00:00:00'
      },
      {
        id: 'laos-star-vip',
        title: 'ลาวสตาร์ VIP',
        date: '2025-08-14',
        drawTime: '2025-08-14 12:25:00',
        cutOffTime: '2025-08-14 12:20:00',
        status: 'past',
        category: {} as LotteryCategory,
        country: 'Laos',
        flag: '🇱🇦'
      }
    ]
  },
  {
    id: 'international',
    name: 'หวยต่างประเทศ',
    color: '#9C27B0',
    events: [
      {
        id: 'hanoi-special',
        title: 'หวยฮานอยพิเศษ',
        date: '2025-08-15',
        drawTime: '2025-08-15 18:00:00',
        cutOffTime: '2025-08-15 17:55:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Vietnam',
        flag: '🇻🇳',
        countdown: '00:00:00:00'
      },
      {
        id: 'hanoi',
        title: 'หวยฮานอย',
        date: '2025-08-15',
        drawTime: '2025-08-15 18:30:00',
        cutOffTime: '2025-08-15 18:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Vietnam',
        flag: '🇻🇳',
        countdown: '00:00:00:00'
      },
      {
        id: 'hanoi-vip',
        title: 'หวยฮานอย VIP',
        date: '2025-08-15',
        drawTime: '2025-08-15 19:00:00',
        cutOffTime: '2025-08-15 18:55:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Vietnam',
        flag: '🇻🇳',
        countdown: '00:00:00:00'
      },
      {
        id: 'laos-development',
        title: 'หวยลาวพัฒนา',
        date: '2025-08-15',
        drawTime: '2025-08-15 19:30:00',
        cutOffTime: '2025-08-15 19:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Laos',
        flag: '🇱🇦',
        countdown: '00:00:00:00'
      }
    ]
  },
  {
    id: 'thai',
    name: 'หวยไทย',
    color: '#4CAF50',
    events: [
      {
        id: 'government',
        title: 'รัฐบาล',
        date: '2025-08-16',
        drawTime: '2025-08-16 14:30:00',
        cutOffTime: '2025-08-16 14:25:00',
        status: 'active',
        category: {} as LotteryCategory,
        country: 'Thailand',
        flag: '🇹🇭',
        countdown: '00:00:00:00'
      },
      {
        id: 'savings-bank',
        title: 'ออมสิน',
        date: '2025-08-01',
        drawTime: '2025-08-01 12:00:00',
        cutOffTime: '2025-08-01 11:55:00',
        status: 'past',
        category: {} as LotteryCategory,
        country: 'Thailand',
        flag: '🇹🇭'
      },
      {
        id: 'bank-for-agriculture',
        title: 'ธกส.',
        date: '2025-08-01',
        drawTime: '2025-08-01 10:00:00',
        cutOffTime: '2025-08-01 09:55:00',
        status: 'past',
        category: {} as LotteryCategory,
        country: 'Thailand',
        flag: '🇹🇭'
      }
    ]
  }
];

// กำหนด category ให้กับ events
lotteryCategories.forEach(category => {
  category.events.forEach(event => {
    event.category = category;
  });
});
