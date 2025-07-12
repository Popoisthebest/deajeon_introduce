import React from "react";
import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";

const HeaderContainer = styled.header`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  text-decoration: none;

  &:hover {
    color: #f0f0f0;
  }
`;

const NavMenu = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
`;

const NavItem = styled.li`
  position: relative;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  &.active {
    background: rgba(255, 255, 255, 0.3);
  }
`;

const StampCount = styled.span`
  background: #ff6b6b;
  color: white;
  border-radius: 50%;
  padding: 0.2rem 0.5rem;
  font-size: 0.8rem;
  margin-left: 0.5rem;
`;

const Header = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <HeaderContainer>
      <Nav>
        <Logo to="/">🏛️ 대전 스탬프 투어</Logo>
        <NavMenu>
          <NavItem>
            <NavLink to="/" className={isActive("/") ? "active" : ""}>
              홈
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink
              to="/places"
              className={isActive("/places") ? "active" : ""}
            >
              장소 찾기
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink
              to="/stampbook"
              className={isActive("/stampbook") ? "active" : ""}
            >
              스탬프북 <StampCount>3/5</StampCount>
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink
              to="/coupons"
              className={isActive("/coupons") ? "active" : ""}
            >
              쿠폰함
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink
              to="/mypage"
              className={isActive("/mypage") ? "active" : ""}
            >
              마이페이지
            </NavLink>
          </NavItem>
        </NavMenu>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;
