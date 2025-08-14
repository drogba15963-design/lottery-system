import React from 'react';
import styled from 'styled-components';
import { lotteryCategories } from '../data/lotteryData';
import LotteryCategory from './LotteryCategory';

const DashboardContainer = styled.div`
  padding: 2rem;
  background-color: #f8f9fa;
  min-height: calc(100vh - 80px);
`;

const DashboardTitle = styled.h1`
  color: #333;
  margin-bottom: 2rem;
  text-align: center;
  font-size: 2rem;
`;

const LotteryDashboard: React.FC = () => {
  return (
    <DashboardContainer>
      <DashboardTitle>ระบบหวยออนไลน์</DashboardTitle>
      
      {lotteryCategories.map((category) => (
        <LotteryCategory key={category.id} category={category} />
      ))}
    </DashboardContainer>
  );
};

export default LotteryDashboard;
