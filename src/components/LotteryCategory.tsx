import React, { useState } from 'react';
import styled from 'styled-components';
import { LotteryCategory as LotteryCategoryType } from '../types/lottery';
import LotteryCard from './LotteryCard';

interface LotteryCategoryProps {
  category: LotteryCategoryType;
}

const CategoryContainer = styled.div`
  background-color: #F5F5DC;
  margin: 1rem 0;
  border-radius: 8px;
  overflow: hidden;
`;

const CategoryHeader = styled.div`
  background-color: ${props => props.color};
  color: white;
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: ${props => props.color}dd;
  }
`;

const CategoryTitle = styled.h2`
  margin: 0;
  font-size: 1.2rem;
  font-weight: 600;
`;

const DropdownArrow = styled.span<{ isOpen: boolean }>`
  transform: rotate(${props => props.isOpen ? '180deg' : '0deg'});
  transition: transform 0.3s;
  font-size: 1.2rem;
`;

const EventsGrid = styled.div<{ isOpen: boolean }>`
  display: ${props => props.isOpen ? 'grid' : 'none'};
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  padding: 1.5rem;
  background-color: #F5F5DC;
`;

const LotteryCategory: React.FC<LotteryCategoryProps> = ({ category }) => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleCategory = () => {
    setIsOpen(!isOpen);
  };

  return (
    <CategoryContainer>
      <CategoryHeader color={category.color} onClick={toggleCategory}>
        <CategoryTitle>{category.name}</CategoryTitle>
        <DropdownArrow isOpen={isOpen}>▼</DropdownArrow>
      </CategoryHeader>
      
      <EventsGrid isOpen={isOpen}>
        {category.events.map((event) => (
          <LotteryCard key={event.id} event={event} />
        ))}
      </EventsGrid>
    </CategoryContainer>
  );
};

export default LotteryCategory;
