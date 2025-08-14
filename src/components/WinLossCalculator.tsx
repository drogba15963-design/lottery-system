import React, { useState } from 'react';
import styled from 'styled-components';
import { LotteryEvent, Bet, WinLossSummary } from '../types/lottery';

const Container = styled.div`
  padding: 2rem;
  background-color: #f8f9fa;
  min-height: calc(100vh - 80px);
`;

const Title = styled.h1`
  color: #333;
  margin-bottom: 2rem;
  text-align: center;
`;

const FormContainer = styled.div`
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  max-width: 800px;
  margin: 0 auto;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
`;

const Button = styled.button`
  background-color: #4CAF50;
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  margin-right: 1rem;
  
  &:hover {
    background-color: #45a049;
  }
`;

const ResultsContainer = styled.div`
  margin-top: 2rem;
  padding: 1.5rem;
  background-color: #f0f8ff;
  border-radius: 8px;
  border-left: 4px solid #2196F3;
`;

const ResultsTitle = styled.h3`
  color: #2196F3;
  margin-bottom: 1rem;
`;

const ResultsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const ResultItem = styled.div`
  background-color: white;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #ddd;
`;

const ResultLabel = styled.div`
  font-weight: 600;
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
`;

const ResultValue = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
`;

const WinLossCalculator: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [winningNumbers, setWinningNumbers] = useState<string>('');
  const [specialNumbers, setSpecialNumbers] = useState<string>('');
  const [results, setResults] = useState<WinLossSummary | null>(null);

  // ข้อมูลจำลองสำหรับการทดสอบ
  const mockEvents: LotteryEvent[] = [
    {
      id: 'laos-extra',
      title: 'หวยลาว Extra',
      date: '2025-08-15',
      drawTime: '2025-08-15 09:25:00',
      cutOffTime: '2025-08-15 09:20:00',
      status: 'closed',
      category: { id: 'laos', name: 'หวยลาว', color: '#4CAF50', events: [] },
      country: 'Laos',
      flag: '🇱🇦'
    }
  ];

  const mockBets: Bet[] = [
    {
      id: 'bet1',
      eventId: 'laos-extra',
      userId: 'user1',
      numbers: ['123', '456', '789'],
      amount: 100,
      timestamp: '2025-08-15 09:15:00',
      status: 'pending'
    },
    {
      id: 'bet2',
      eventId: 'laos-extra',
      userId: 'user2',
      numbers: ['123', '999', '888'],
      amount: 200,
      timestamp: '2025-08-15 09:10:00',
      status: 'pending'
    }
  ];

  const calculateWinLoss = () => {
    if (!selectedEvent || !winningNumbers) return;

    const eventBets = mockBets.filter(bet => bet.eventId === selectedEvent);
    const totalBets = eventBets.length;
    const totalAmount = eventBets.reduce((sum, bet) => sum + bet.amount, 0);
    
    // คำนวณการชนะ (ตัวอย่างง่ายๆ)
    const winningAmount = totalAmount * 0.3; // 30% ของยอดรวม
    const lossAmount = totalAmount * 0.7; // 70% ของยอดรวม
    const netProfit = winningAmount - lossAmount;

    setResults({
      eventId: selectedEvent,
      totalBets,
      totalAmount,
      winningAmount,
      lossAmount,
      netProfit
    });
  };

  const resetForm = () => {
    setSelectedEvent('');
    setWinningNumbers('');
    setSpecialNumbers('');
    setResults(null);
  };

  return (
    <Container>
      <Title>ระบบตัดยอดแพ้ชนะ</Title>
      
      <FormContainer>
        <FormGroup>
          <Label>เลือกหวย:</Label>
          <Select 
            value={selectedEvent} 
            onChange={(e) => setSelectedEvent(e.target.value)}
          >
            <option value="">-- เลือกหวย --</option>
            {mockEvents.map(event => (
              <option key={event.id} value={event.id}>
                {event.title} - {event.date}
              </option>
            ))}
          </Select>
        </FormGroup>

        <FormGroup>
          <Label>เลขที่ออก (คั่นด้วยเครื่องหมายจุลภาค):</Label>
          <Input
            type="text"
            value={winningNumbers}
            onChange={(e) => setWinningNumbers(e.target.value)}
            placeholder="เช่น: 123, 456, 789"
          />
        </FormGroup>

        <FormGroup>
          <Label>เลขพิเศษ (ถ้ามี):</Label>
          <Input
            type="text"
            value={specialNumbers}
            onChange={(e) => setSpecialNumbers(e.target.value)}
            placeholder="เช่น: 999, 888"
          />
        </FormGroup>

        <div>
          <Button onClick={calculateWinLoss}>คำนวณยอดแพ้ชนะ</Button>
          <Button onClick={resetForm} style={{ backgroundColor: '#f44336' }}>
            รีเซ็ต
          </Button>
        </div>

        {results && (
          <ResultsContainer>
            <ResultsTitle>ผลการคำนวณยอดแพ้ชนะ</ResultsTitle>
            <ResultsGrid>
              <ResultItem>
                <ResultLabel>จำนวนบิลทั้งหมด</ResultLabel>
                <ResultValue>{results.totalBets.toLocaleString()}</ResultValue>
              </ResultItem>
              <ResultItem>
                <ResultLabel>ยอดรวมทั้งหมด</ResultLabel>
                <ResultValue>฿{results.totalAmount.toLocaleString()}</ResultValue>
              </ResultItem>
              <ResultItem>
                <ResultLabel>ยอดชนะ</ResultLabel>
                <ResultValue style={{ color: '#4CAF50' }}>
                  ฿{results.winningAmount.toLocaleString()}
                </ResultValue>
              </ResultItem>
              <ResultItem>
                <ResultLabel>ยอดแพ้</ResultLabel>
                <ResultValue style={{ color: '#F44336' }}>
                  ฿{results.lossAmount.toLocaleString()}
                </ResultValue>
              </ResultItem>
              <ResultItem>
                <ResultLabel>กำไร/ขาดทุน</ResultLabel>
                <ResultValue style={{ 
                  color: results.netProfit >= 0 ? '#4CAF50' : '#F44336' 
                }}>
                  ฿{results.netProfit.toLocaleString()}
                </ResultValue>
              </ResultItem>
            </ResultsGrid>
          </ResultsContainer>
        )}
      </FormContainer>
    </Container>
  );
};

export default WinLossCalculator;
