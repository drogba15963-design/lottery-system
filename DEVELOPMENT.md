# คู่มือการพัฒนา ระบบหวยออนไลน์

## การตั้งค่า Development Environment

### 1. ความต้องการของระบบ
- Node.js (เวอร์ชัน 16 หรือสูงกว่า)
- npm หรือ yarn
- Git
- Code editor (VS Code แนะนำ)

### 2. การติดตั้ง Dependencies
```bash
# Clone โปรเจค
git clone <repository-url>
cd lottery-system

# ติดตั้ง dependencies
npm install

# หรือใช้ yarn
yarn install
```

### 3. การเริ่มต้น Development Server
```bash
# เริ่มต้น development server
npm start

# หรือใช้ yarn
yarn start
```

## โครงสร้างโปรเจค

```
src/
├── components/          # React Components
│   ├── Header.tsx      # ส่วนหัวเว็บไซต์
│   ├── LotteryCard.tsx # การ์ดแสดงข้อมูลหวย
│   ├── LotteryCategory.tsx # หมวดหมู่หวย
│   ├── LotteryDashboard.tsx # หน้าแรก
│   ├── WinLossCalculator.tsx # ระบบตัดยอดแพ้ชนะ
│   └── ResultEntry.tsx # ระบบคีย์ผล
├── context/            # React Context
│   └── LotteryContext.tsx # Context สำหรับสถานะ
├── hooks/              # Custom Hooks
│   └── useLottery.ts   # Hook สำหรับจัดการหวย
├── types/              # TypeScript Types
│   └── lottery.ts      # Interface และ Types
├── data/               # ข้อมูลจำลอง
│   ├── lotteryData.ts  # ข้อมูลหวย
│   └── mockData.ts     # ข้อมูลจำลองอื่นๆ
├── styles/             # Styled Components
│   ├── GlobalStyles.ts # Global Styles
│   ├── responsive.ts   # Responsive Utilities
│   └── animations.ts   # Animations
├── utils/              # Utility Functions
│   └── helpers.ts      # Helper Functions
├── constants/          # Constants
│   └── lottery.ts      # Constants สำหรับหวย
├── App.tsx             # Component หลัก
└── index.tsx           # Entry Point
```

## การพัฒนา Components

### 1. การสร้าง Component ใหม่
```typescript
import React from 'react';
import styled from 'styled-components';

interface ComponentProps {
  title: string;
  onClick?: () => void;
}

const StyledComponent = styled.div`
  // Styling
`;

const NewComponent: React.FC<ComponentProps> = ({ title, onClick }) => {
  return (
    <StyledComponent onClick={onClick}>
      {title}
    </StyledComponent>
  );
};

export default NewComponent;
```

### 2. การใช้ Styled Components
```typescript
import styled from 'styled-components';
import { media, flex, spacing } from '../styles/responsive';

const Container = styled.div`
  ${flex.center}
  ${spacing.p(3)}
  
  ${media.mobile`
    ${spacing.p(2)}
  `}
`;
```

### 3. การใช้ TypeScript
```typescript
// กำหนด interface
interface LotteryEvent {
  id: string;
  title: string;
  date: string;
  status: 'active' | 'closed' | 'past';
}

// ใช้ใน component
const LotteryCard: React.FC<{ event: LotteryEvent }> = ({ event }) => {
  return <div>{event.title}</div>;
};
```

## การจัดการ State

### 1. Local State
```typescript
const [count, setCount] = useState(0);
const [isOpen, setIsOpen] = useState(false);
```

### 2. Context State
```typescript
import { useLotteryContext } from '../context/LotteryContext';

const { state, addResult } = useLotteryContext();
```

### 3. Custom Hooks
```typescript
import { useLottery } from '../hooks/useLottery';

const { categories, searchLottery } = useLottery();
```

## การจัดการ Styling

### 1. Styled Components
```typescript
const Button = styled.button<{ variant: 'primary' | 'secondary' }>`
  background-color: ${props => 
    props.variant === 'primary' ? '#2196F3' : '#6c757d'
  };
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  
  &:hover {
    opacity: 0.9;
  }
`;
```

### 2. Responsive Design
```typescript
import { media } from '../styles/responsive';

const Container = styled.div`
  padding: 1rem;
  
  ${media.tablet`
    padding: 2rem;
  `}
  
  ${media.desktop`
    padding: 3rem;
  `}
`;
```

### 3. Animations
```typescript
import { fadeInUp, pulse } from '../styles/animations';

const AnimatedCard = styled.div`
  animation: ${fadeInUp} 0.5s ease-out;
  
  &:hover {
    animation: ${pulse} 1s infinite;
  }
`;
```

## การจัดการ Data

### 1. Mock Data
```typescript
// สร้างข้อมูลจำลอง
export const mockEvents: LotteryEvent[] = [
  {
    id: 'event1',
    title: 'หวยลาว Extra',
    date: '2025-08-15',
    status: 'active'
  }
];
```

### 2. API Integration
```typescript
const fetchLotteryEvents = async () => {
  try {
    const response = await fetch('/api/lottery-events');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching events:', error);
    return [];
  }
};
```

## การ Testing

### 1. Unit Tests
```typescript
import { render, screen } from '@testing-library/react';
import LotteryCard from './LotteryCard';

test('renders lottery card title', () => {
  const mockEvent = {
    id: '1',
    title: 'หวยลาว Extra',
    date: '2025-08-15',
    status: 'active'
  };
  
  render(<LotteryCard event={mockEvent} />);
  expect(screen.getByText('หวยลาว Extra')).toBeInTheDocument();
});
```

### 2. Integration Tests
```typescript
test('can add new lottery result', () => {
  render(<ResultEntry />);
  
  const input = screen.getByLabelText('เลขที่ออก');
  fireEvent.change(input, { target: { value: '123, 456' } });
  
  const submitButton = screen.getByText('บันทึกผลลัพธ์');
  fireEvent.click(submitButton);
  
  expect(screen.getByText('บันทึกผลลัพธ์สำเร็จ')).toBeInTheDocument();
});
```

## การ Debug

### 1. Console Logging
```typescript
console.log('Current state:', state);
console.log('Event data:', event);
```

### 2. React DevTools
- ติดตั้ง React Developer Tools extension
- ตรวจสอบ component tree
- ดู state และ props

### 3. Browser DevTools
- Network tab สำหรับ API calls
- Console สำหรับ errors
- Elements tab สำหรับ DOM

## การ Build และ Deploy

### 1. Development Build
```bash
npm run build
```

### 2. Production Build
```bash
npm run build
npm run test
```

### 3. Deploy
```bash
npm run deploy
```

## Best Practices

### 1. Code Organization
- แยก components ตามหน้าที่
- ใช้ meaningful names
- เก็บ logic ใน custom hooks

### 2. Performance
- ใช้ React.memo สำหรับ components
- ใช้ useCallback และ useMemo
- Lazy loading สำหรับ routes

### 3. Accessibility
- ใช้ semantic HTML
- เพิ่ม ARIA labels
- Keyboard navigation support

### 4. Error Handling
- ใช้ try-catch blocks
- แสดง error messages ที่ user-friendly
- Log errors สำหรับ debugging

## การ Troubleshoot

### 1. Common Issues
- Dependencies conflicts
- TypeScript errors
- Styled Components issues
- Build errors

### 2. Solutions
- ลบ node_modules และ package-lock.json
- npm install ใหม่
- ตรวจสอบ TypeScript configuration
- ตรวจสอบ import paths

## การ Contribute

### 1. Git Workflow
```bash
# สร้าง branch ใหม่
git checkout -b feature/new-feature

# Commit changes
git add .
git commit -m "Add new feature"

# Push และ create PR
git push origin feature/new-feature
```

### 2. Code Review
- ตรวจสอบ code quality
- ตรวจสอบ TypeScript types
- ตรวจสอบ styling consistency
- ตรวจสอบ accessibility

### 3. Testing
- รัน tests ทั้งหมด
- ตรวจสอบ build process
- ทดสอบใน browser ต่างๆ
