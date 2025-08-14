import React, { useState } from 'react';
import styled from 'styled-components';
import { LotteryEvent, LotteryResult } from '../types/lottery';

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
  background-color: #2196F3;
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  margin-right: 1rem;
  
  &:hover {
    background-color: #1976D2;
  }
`;

const SuccessMessage = styled.div`
  background-color: #d4edda;
  color: #155724;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #c3e6cb;
  margin-top: 1rem;
`;

const ErrorMessage = styled.div`
  background-color: #f8d7da;
  color: #721c24;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #f5c6cb;
  margin-top: 1rem;
`;

const ResultsHistory = styled.div`
  margin-top: 2rem;
  padding: 1.5rem;
  background-color: #f8f9fa;
  border-radius: 8px;
`;

const HistoryTitle = styled.h3`
  color: #333;
  margin-bottom: 1rem;
`;

const HistoryItem = styled.div`
  background-color: white;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #ddd;
  margin-bottom: 1rem;
`;

const HistoryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const HistoryEvent = styled.div`
  font-weight: 600;
  color: #333;
`;

const HistoryTimestamp = styled.div`
  font-size: 0.9rem;
  color: #666;
`;

const HistoryNumbers = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const NumberTag = styled.span`
  background-color: #e3f2fd;
  color: #1976d2;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.9rem;
`;

const SpecialNumberTag = styled.span`
  background-color: #fff3e0;
  color: #f57c00;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.9rem;
`;

const ResultEntry: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [numbers, setNumbers] = useState<string>('');
  const [specialNumbers, setSpecialNumbers] = useState<string>('');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [resultsHistory, setResultsHistory] = useState<LotteryResult[]>([]);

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
    },
    {
      id: 'laos-tv',
      title: 'หวยลาว TV',
      date: '2025-08-15',
      drawTime: '2025-08-15 10:25:00',
      cutOffTime: '2025-08-15 10:20:00',
      status: 'closed',
      category: { id: 'laos', name: 'หวยลาว', color: '#4CAF50', events: [] },
      country: 'Laos',
      flag: '🇱🇦'
    }
  ];

  const submitResults = () => {
    if (!selectedEvent || !numbers.trim()) {
      setMessage({ type: 'error', text: 'กรุณากรอกข้อมูลให้ครบถ้วน' });
      return;
    }

    const numbersArray = numbers.split(',').map(n => n.trim()).filter(n => n);
    const specialNumbersArray = specialNumbers.split(',').map(n => n.trim()).filter(n => n);

    if (numbersArray.length === 0) {
      setMessage({ type: 'error', text: 'กรุณากรอกเลขที่ออกอย่างน้อย 1 ตัว' });
      return;
    }

    const newResult: LotteryResult = {
      numbers: numbersArray,
      specialNumbers: specialNumbersArray.length > 0 ? specialNumbersArray : undefined,
      timestamp: new Date().toLocaleString('th-TH'),
      enteredBy: 'demo01'
    };

    // เพิ่มผลลัพธ์ใหม่เข้าไปในประวัติ
    setResultsHistory(prev => [newResult, ...prev]);

    setMessage({ 
      type: 'success', 
      text: `บันทึกผลลัพธ์สำเร็จ: ${numbersArray.join(', ')}${specialNumbersArray.length > 0 ? ` (เลขพิเศษ: ${specialNumbersArray.join(', ')})` : ''}` 
    });

    // รีเซ็ตฟอร์ม
    setSelectedEvent('');
    setNumbers('');
    setSpecialNumbers('');
  };

  const resetForm = () => {
    setSelectedEvent('');
    setNumbers('');
    setSpecialNumbers('');
    setMessage(null);
  };

  return (
    <Container>
      <Title>ระบบคีย์ผล</Title>
      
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
            value={numbers}
            onChange={(e) => setNumbers(e.target.value)}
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
          <Button onClick={submitResults}>บันทึกผลลัพธ์</Button>
          <Button onClick={resetForm} style={{ backgroundColor: '#f44336' }}>
            รีเซ็ต
          </Button>
        </div>

        {message && (
          message.type === 'success' ? (
            <SuccessMessage>{message.text}</SuccessMessage>
          ) : (
            <ErrorMessage>{message.text}</ErrorMessage>
          )
        )}
      </FormContainer>

      {resultsHistory.length > 0 && (
        <ResultsHistory>
          <HistoryTitle>ประวัติการคีย์ผลลัพธ์</HistoryTitle>
          {resultsHistory.map((result, index) => (
            <HistoryItem key={index}>
              <HistoryHeader>
                <HistoryEvent>หวยลาว Extra - 2025-08-15</HistoryEvent>
                <HistoryTimestamp>{result.timestamp}</HistoryTimestamp>
              </HistoryHeader>
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>เลขที่ออก:</strong>
                <HistoryNumbers>
                  {result.numbers.map((num, i) => (
                    <NumberTag key={i}>{num}</NumberTag>
                  ))}
                </HistoryNumbers>
              </div>
              {result.specialNumbers && result.specialNumbers.length > 0 && (
                <div>
                  <strong>เลขพิเศษ:</strong>
                  <HistoryNumbers>
                    {result.specialNumbers.map((num, i) => (
                      <SpecialNumberTag key={i}>{num}</SpecialNumberTag>
                    ))}
                  </HistoryNumbers>
                </div>
              )}
              <div style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#666' }}>
                คีย์โดย: {result.enteredBy}
              </div>
            </HistoryItem>
          ))}
        </ResultsHistory>
      )}
    </Container>
  );
};

export default ResultEntry;
