import React from 'react';
import styled from 'styled-components';
import { LotteryEvent } from '../types/lottery';

interface LotteryCardProps {
  event: LotteryEvent;
}

const Card = styled.div<{ status: string; color: string }>`
  background-color: ${props => props.status === 'past' ? '#333' : props.color};
  color: white;
  padding: 1rem;
  border-radius: 8px;
  min-width: 200px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-2px);
  }
`;

const Title = styled.h3`
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
  font-weight: 600;
`;

const Date = styled.div`
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  opacity: 0.9;
`;

const FlagSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
`;

const Flag = styled.span`
  font-size: 1.5rem;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
  font-size: 0.85rem;
`;

const Icon = styled.span<{ color: string }>`
  color: ${props => props.color};
  font-size: 0.8rem;
`;

const Countdown = styled.div`
  font-weight: 600;
  font-size: 0.9rem;
  color: #FFD700;
`;

const LotteryCard: React.FC<LotteryCardProps> = ({ event }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <Icon color="#4CAF50">✓</Icon>;
      case 'closed':
        return <Icon color="#F44336">✗</Icon>;
      case 'past':
        return <Icon color="#9E9E9E">●</Icon>;
      default:
        return null;
    }
  };

  const getTimeIcon = (color: string) => {
    return <Icon color={color}>●</Icon>;
  };

  return (
    <Card status={event.status} color={event.category.color}>
      <Title>{event.title}</Title>
      <Date>{event.date}</Date>
      
      <FlagSection>
        <Flag>{event.flag}</Flag>
      </FlagSection>
      
      <InfoRow>
        {getTimeIcon(event.category.color)}
        <span>เวลา: {event.drawTime}</span>
      </InfoRow>
      
      <InfoRow>
        {getStatusIcon(event.status)}
        <span>ตัดยอด: {event.status === 'active' ? event.countdown : event.drawTime}</span>
      </InfoRow>
      
      {event.status === 'active' && event.countdown && (
        <Countdown>{event.countdown}</Countdown>
      )}
    </Card>
  );
};

export default LotteryCard;
