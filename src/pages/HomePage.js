import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import sungSimDangImg from "../assets/imgs/1794428356_bVnev7Uo_5b46b8fc2a15fc666f87d08a124c1b77ad327e19.jpg";

const HomeContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0;
`;

const FullWidthImage = styled.img`
  width: 100vw;
  height: calc(100vh - 72px); /* 헤더 높이(예: 72px)만큼 제외 */
  object-fit: cover;
  display: block;
  margin-left: calc(-50vw + 50%);
  margin-top: 0;
  margin-bottom: 40px;
  padding: 0;
`;

// Hero Section
const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  border-radius: 20px;
  text-align: center;
  margin-bottom: 3rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="2" fill="rgba(255,255,255,0.1)"/></svg>')
      repeat;
    opacity: 0.3;
  }
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
  position: relative;
  z-index: 1;
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  position: relative;
  z-index: 1;
`;

const CTAButton = styled(Link)`
  display: inline-block;
  background: #ff6b6b;
  color: white;
  padding: 1rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  position: relative;
  z-index: 1;

  &:hover {
    background: #ff5252;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 107, 107, 0.4);
  }
`;

// Mission Overview Section
const MissionSection = styled.section`
  background: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  margin-bottom: 3rem;
  text-align: center;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 2rem;
`;

const MissionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const MissionCard = styled.div`
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 15px;
  border-left: 5px solid #3498db;

  h3 {
    color: #2c3e50;
    margin-bottom: 1rem;
  }

  p {
    color: #7f8c8d;
    line-height: 1.6;
  }
`;

// Recommended Course Section
const CourseSection = styled.section`
  background: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  margin-bottom: 3rem;
`;

const CourseCard = styled.div`
  background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
  color: white;
  padding: 2rem;
  border-radius: 15px;
  margin-top: 2rem;
  position: relative;
  overflow: hidden;
`;

const CourseTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
`;

const CourseDescription = styled.p`
  margin-bottom: 1.5rem;
  opacity: 0.9;
`;

const CourseSteps = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const Step = styled.div`
  background: rgba(255, 255, 255, 0.2);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
`;

const ViewCourseButton = styled(Link)`
  display: inline-block;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: bold;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
  }
`;

// Reviews Section
const ReviewsSection = styled.section`
  background: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
`;

const ReviewsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ReviewCard = styled.div`
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 15px;
  border-left: 4px solid #e74c3c;
`;

const ReviewHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
`;

const ReviewAvatar = styled.div`
  width: 50px;
  height: 50px;
  background: #ddd;
  border-radius: 50%;
  margin-right: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
`;

const ReviewInfo = styled.div`
  flex: 1;
`;

const ReviewAuthor = styled.div`
  font-weight: bold;
  color: #2c3e50;
`;

const ReviewRating = styled.div`
  color: #f39c12;
  font-size: 0.9rem;
`;

const ReviewText = styled.p`
  color: #7f8c8d;
  line-height: 1.6;
  margin-bottom: 0.5rem;
`;

const ReviewPlace = styled.div`
  color: #3498db;
  font-size: 0.9rem;
  font-weight: bold;
`;

const ArrowButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.18);
  border: none;
  color: #333;
  font-size: 2.5rem;
  z-index: 2;
  cursor: pointer;
  padding: 0.5rem 1.2rem;
  border-radius: 50%;
  transition: background 0.2s;
  &:hover {
    background: rgba(0, 0, 0, 0.32);
    color: #111;
  }
`;

const CarouselWrapper = styled.div`
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  margin-bottom: 0;
  position: relative;
  height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  overflow: hidden;
`;

const CarouselInner = styled.div`
  display: flex;
  transition: transform 0.5s cubic-bezier(0.77, 0, 0.18, 1);
  will-change: transform;
  height: 600px;
`;

const HomePage = () => {
  return (
    <HomeContainer>
      {/* 헤더 바로 아래에 이미지 */}
      <FullWidthImage src={sungSimDangImg} alt="성심당 외관" />

      {/* Hero Section */}
      <HeroSection>
        <HeroTitle>성심당 쿠폰을 받고, 대전을 여행하세요</HeroTitle>
        <HeroSubtitle>
          방문만 해도 스탬프 지급! 스탬프 5개 모으면 성심당 쿠폰을 받을 수
          있어요
        </HeroSubtitle>
        <CTAButton to="/places">지금 시작하기</CTAButton>
      </HeroSection>

      {/* Mission Overview Section */}
      <MissionSection>
        <SectionTitle>🎯 미션 & 스탬프 시스템</SectionTitle>
        <MissionGrid>
          <MissionCard>
            <h3>📍 방문하기</h3>
            <p>
              대전의 다양한 장소를 방문하고 스탬프를 받아보세요. 단순
              방문만으로도 스탬프가 지급됩니다!
            </p>
          </MissionCard>
          <MissionCard>
            <h3>🍽️ 체험하기</h3>
            <p>
              맛집에서 식사하거나, 체험 프로그램에 참여하면 추가 스탬프를 받을
              수 있어요.
            </p>
          </MissionCard>
          <MissionCard>
            <h3>🎁 쿠폰 받기</h3>
            <p>
              스탬프 5개를 모으면 성심당에서 사용할 수 있는 쿠폰을 발급받을 수
              있습니다!
            </p>
          </MissionCard>
        </MissionGrid>
      </MissionSection>

      {/* Recommended Course Section */}
      <CourseSection>
        <SectionTitle>🌟 오늘의 추천 코스</SectionTitle>
        <CourseCard>
          <CourseTitle>🍜 미식 코스 - 대전 맛집 탐방</CourseTitle>
          <CourseDescription>
            대전의 유명 맛집들을 방문하며 스탬프를 모아보세요. 각 맛집에서
            시식하면 추가 스탬프를 받을 수 있어요!
          </CourseDescription>
          <CourseSteps>
            <Step>1. 성심당 방문</Step>
            <Step>2. 대전맛집 탐방</Step>
            <Step>3. 스탬프 수집</Step>
            <Step>4. 쿠폰 발급</Step>
          </CourseSteps>
          <ViewCourseButton to="/places?category=food">
            코스 보기
          </ViewCourseButton>
        </CourseCard>
      </CourseSection>

      {/* Reviews Section */}
      <ReviewsSection>
        <SectionTitle>💬 참여 후기</SectionTitle>
        <ReviewsGrid>
          <ReviewCard>
            <ReviewHeader>
              <ReviewAvatar>👤</ReviewAvatar>
              <ReviewInfo>
                <ReviewAuthor>김대전</ReviewAuthor>
                <ReviewRating>⭐⭐⭐⭐⭐</ReviewRating>
              </ReviewInfo>
            </ReviewHeader>
            <ReviewText>
              "성심당 쿠폰 받고 대전 맛집들도 다녀왔어요! 스탬프 모으는 재미가
              있어서 다음에도 참여할 예정이에요."
            </ReviewText>
            <ReviewPlace>📍 성심당, 대전맛집</ReviewPlace>
          </ReviewCard>

          <ReviewCard>
            <ReviewHeader>
              <ReviewAvatar>👤</ReviewAvatar>
              <ReviewInfo>
                <ReviewAuthor>이여행</ReviewAuthor>
                <ReviewRating>⭐⭐⭐⭐⭐</ReviewRating>
              </ReviewInfo>
            </ReviewHeader>
            <ReviewText>
              "가족과 함께 대전 과학관도 가고 맛집도 다녀왔어요. 아이들이 스탬프
              모으는 걸 좋아해서 다음에도 꼭 참여할게요!"
            </ReviewText>
            <ReviewPlace>📍 대전과학관, 맛집</ReviewPlace>
          </ReviewCard>

          <ReviewCard>
            <ReviewHeader>
              <ReviewAvatar>👤</ReviewAvatar>
              <ReviewInfo>
                <ReviewAuthor>박관광</ReviewAuthor>
                <ReviewRating>⭐⭐⭐⭐⭐</ReviewRating>
              </ReviewInfo>
            </ReviewHeader>
            <ReviewText>
              "대전의 숨겨진 맛집들을 발견할 수 있어서 좋았어요. 스탬프 모으면서
              자연스럽게 대전을 탐험할 수 있었어요."
            </ReviewText>
            <ReviewPlace>📍 대전 맛집 투어</ReviewPlace>
          </ReviewCard>
        </ReviewsGrid>
      </ReviewsSection>
    </HomeContainer>
  );
};

export default HomePage;
