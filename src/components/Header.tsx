import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background-color: #8B4513;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const NavMenu = styled.nav`
  display: flex;
  gap: 2rem;
  align-items: center;
`;

const NavLink = styled.a`
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: rgba(255,255,255,0.1);
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const UserButton = styled.button`
  background-color: white;
  color: #8B4513;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background-color: #f5f5f5;
  }
`;

const UserIcon = styled.div`
  width: 24px;
  height: 24px;
  background-color: #8B4513;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
`;

const Header: React.FC = () => {
  return (
    <HeaderContainer>
      <NavMenu>
        <NavLink href="#home">หน้าแรก</NavLink>
        <NavLink href="#reports">รายงาน</NavLink>
        <NavLink href="#winloss">สรุปยอดแพ้ชนะ</NavLink>
        <NavLink href="#billsummary">สรุปยอดตามบิล</NavLink>
        <NavLink href="#checkbills">ตรวจสอบบิล</NavLink>
        <NavLink href="#checkitems">ตรวจสอบรายการ</NavLink>
        <NavLink href="#settings">ตั้งค่า</NavLink>
        <NavLink href="#customersummary">สรุปยอดลูกค้า</NavLink>
        <NavLink href="#summary">สรุปยอด</NavLink>
      </NavMenu>
      
      <UserSection>
        <UserButton>
          demo01
          <span>▼</span>
        </UserButton>
        <UserIcon>U</UserIcon>
      </UserSection>
    </HeaderContainer>
  );
};

export default Header;
