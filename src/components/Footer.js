import React from "react";
import styled from "styled-components";

const FooterContainer = styled.footer`
  background: #2c3e50;
  color: white;
  padding: 2rem 0;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const FooterSection = styled.div`
  h3 {
    color: #3498db;
    margin-bottom: 1rem;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    margin-bottom: 0.5rem;
  }

  a {
    color: #bdc3c7;
    text-decoration: none;

    &:hover {
      color: white;
    }
  }
`;

const Copyright = styled.div`
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid #34495e;
  margin-top: 2rem;
  color: #95a5a6;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h3>🏛️ 대전 스탬프 투어</h3>
          <p>성심당과 함께하는 대전 탐험 플랫폼</p>
          <p>지역 경제 활성화와 관광 발전을 위한 서비스</p>
        </FooterSection>

        <FooterSection>
          <h3>빠른 링크</h3>
          <ul>
            <li>
              <a href="/">홈</a>
            </li>
            <li>
              <a href="/places">장소 찾기</a>
            </li>
            <li>
              <a href="/stampbook">스탬프북</a>
            </li>
            <li>
              <a href="/coupons">쿠폰함</a>
            </li>
          </ul>
        </FooterSection>

        <FooterSection>
          <h3>카테고리</h3>
          <ul>
            <li>
              <a href="/places?category=food">미식</a>
            </li>
            <li>
              <a href="/places?category=science">과학</a>
            </li>
            <li>
              <a href="/places?category=art">예술</a>
            </li>
            <li>
              <a href="/places?category=photo">포토존</a>
            </li>
            <li>
              <a href="/places?category=experience">체험</a>
            </li>
          </ul>
        </FooterSection>

        <FooterSection>
          <h3>고객 지원</h3>
          <ul>
            <li>
              <a href="/mypage">마이페이지</a>
            </li>
            <li>
              <a href="/reviews">후기</a>
            </li>
            <li>
              <a href="#">문의하기</a>
            </li>
            <li>
              <a href="#">이용약관</a>
            </li>
          </ul>
        </FooterSection>
      </FooterContent>

      <Copyright>
        <p>&copy; 2024 대전 스탬프 투어. All rights reserved.</p>
        <p>성심당과 함께하는 지역 관광 활성화 프로젝트</p>
      </Copyright>
    </FooterContainer>
  );
};

export default Footer;
