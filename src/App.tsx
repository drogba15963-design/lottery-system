import React, { useState } from 'react';
import styled from 'styled-components';
import { LotteryProvider } from './context/LotteryContext';
import { GlobalStyles } from './styles/GlobalStyles';
import Header from './components/Header';
import LotteryDashboard from './components/LotteryDashboard';
import WinLossCalculator from './components/WinLossCalculator';
import ResultEntry from './components/ResultEntry';

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #f8f9fa;
`;

const ContentContainer = styled.div`
  padding-top: 80px;
`;

const NavigationTabs = styled.div`
  background-color: white;
  border-bottom: 1px solid #ddd;
  padding: 0 2rem;
`;

const TabButton = styled.button<{ isActive: boolean }>`
  background-color: ${props => props.isActive ? '#2196F3' : 'transparent'};
  color: ${props => props.isActive ? 'white' : '#333'};
  border: none;
  padding: 1rem 2rem;
  margin-right: 0.5rem;
  cursor: pointer;
  border-radius: 4px 4px 0 0;
  font-weight: 500;
  transition: all 0.2s;
  
  &:hover {
    background-color: ${props => props.isActive ? '#1976D2' : '#f5f5f5'};
  }
`;
interface TabContentProps {
  isActive: boolean;
}
const TabContent = styled.div<TabContentProps>`
  display: ${props => props.isActive ? 'block' : 'none'};
`;

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'winloss' | 'results'>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <LotteryDashboard />;
      case 'winloss':
        return <WinLossCalculator />;
      case 'results':
        return <ResultEntry />;
      default:
        return <LotteryDashboard />;
    }
  };

  return (
    <LotteryProvider>
      <GlobalStyles />
      <AppContainer>
        <Header />
        <ContentContainer>
          <NavigationTabs>
            <TabButton 
              isActive={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')}
            >
              หน้าแรก
            </TabButton>
            <TabButton 
              isActive={activeTab === 'winloss'} 
              onClick={() => setActiveTab('winloss')}
            >
              ระบบตัดยอดแพ้ชนะ
            </TabButton>
            <TabButton 
              isActive={activeTab === 'results'} 
              onClick={() => setActiveTab('results')}
            >
              ระบบคีย์ผล
            </TabButton>
          </NavigationTabs>
          
          <TabContent isActive={activeTab === 'dashboard'}>
            {renderContent()}
          </TabContent>
          <TabContent isActive={activeTab === 'winloss'}>
            {renderContent()}
          </TabContent>
          <TabContent isActive={activeTab === 'results'}>
            {renderContent()}
          </TabContent>
        </ContentContainer>
      </AppContainer>
    </LotteryProvider>
  );
};

export default App;
