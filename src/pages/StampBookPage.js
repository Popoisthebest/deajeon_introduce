import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 1rem;
`;

const PageSubtitle = styled.p`
  font-size: 1.1rem;
  color: #7f8c8d;
`;

// Progress Section
const ProgressSection = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  text-align: center;
  margin-bottom: 3rem;
  position: relative;
  overflow: hidden;
`;

const ProgressTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 1rem;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 20px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  margin: 2rem 0;
  overflow: hidden;
  position: relative;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: #ff6b6b;
  width: ${(props) => props.progress}%;
  transition: width 0.5s ease;
  border-radius: 10px;
`;

const ProgressText = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const CouponStatus = styled.div`
  background: rgba(255, 255, 255, 0.2);
  padding: 1rem 2rem;
  border-radius: 15px;
  margin-top: 2rem;
  font-weight: bold;
`;

// Stamps Grid
const StampsSection = styled.div`
  background: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h3`
  color: #2c3e50;
  margin-bottom: 2rem;
  text-align: center;
  font-size: 1.5rem;
`;

const StampsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const StampCard = styled.div`
  background: ${(props) => (props.collected ? "#f8f9fa" : "#ecf0f1")};
  border: 3px solid ${(props) => (props.collected ? "#27ae60" : "#bdc3c7")};
  border-radius: 15px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  }
`;

const StampIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: ${(props) => (props.collected ? 1 : 0.5)};
  filter: ${(props) => (props.collected ? "none" : "grayscale(100%)")};
`;

const StampName = styled.h4`
  color: ${(props) => (props.collected ? "#2c3e50" : "#95a5a6")};
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
`;

const StampCategory = styled.div`
  color: #3498db;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  font-weight: bold;
`;

const StampStatus = styled.div`
  font-weight: bold;
  font-size: 1.1rem;
  margin-bottom: 1rem;
`;

const StampDate = styled.div`
  color: #7f8c8d;
  font-size: 0.9rem;
`;

const CollectButton = styled(Link)`
  display: inline-block;
  background: ${(props) => (props.collected ? "#27ae60" : "#3498db")};
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: bold;
  transition: all 0.3s ease;
  margin-top: 1rem;

  &:hover {
    background: ${(props) => (props.collected ? "#229954" : "#2980b9")};
    transform: translateY(-2px);
  }
`;

const Badge = styled.div`
  position: absolute;
  top: -10px;
  right: -10px;
  background: #e74c3c;
  color: white;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
`;

// Course Section
const CourseSection = styled.div`
  background: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
`;

const CourseCard = styled.div`
  background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
  color: white;
  padding: 2rem;
  border-radius: 15px;
  margin-bottom: 2rem;
`;

const CourseTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
`;

const CourseProgress = styled.div`
  margin: 1rem 0;
`;

const CourseSteps = styled.div`
  display: flex;
  gap: 1rem;
  margin: 1rem 0;
  flex-wrap: wrap;
`;

const Step = styled.div`
  background: rgba(255, 255, 255, 0.2);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  ${(props) =>
    props.completed &&
    `
    background: rgba(39, 174, 96, 0.8);
  `}
`;

const StampBookPage = () => {
  const totalStamps = 5;
  const collectedStamps = 3;
  const progress = (collectedStamps / totalStamps) * 100;
  const remainingStamps = totalStamps - collectedStamps;

  const stamps = [
    {
      id: 1,
      name: "성심당 본점",
      category: "미식",
      icon: "🍞",
      collected: true,
      date: "2024-01-15",
      badge: "hot",
    },
    {
      id: 2,
      name: "대전과학관",
      category: "과학",
      icon: "🔬",
      collected: false,
      date: null,
      badge: null,
    },
    {
      id: 3,
      name: "대전예술의전당",
      category: "예술",
      icon: "🎨",
      collected: true,
      date: "2024-01-10",
      badge: null,
    },
    {
      id: 4,
      name: "대전맛집 거리",
      category: "미식",
      icon: "🍜",
      collected: true,
      date: "2024-01-12",
      badge: "hot",
    },
    {
      id: 5,
      name: "대전포토존",
      category: "포토존",
      icon: "📸",
      collected: false,
      date: null,
      badge: "new",
    },
  ];

  const courses = [
    {
      id: 1,
      name: "미식 코스",
      description: "대전의 맛집들을 방문하며 스탬프를 모아보세요",
      steps: ["성심당 본점", "대전맛집 거리", "추가 맛집 3곳"],
      completed: 2,
      total: 5,
    },
    {
      id: 2,
      name: "문화 코스",
      description: "대전의 문화 공간들을 탐방하며 스탬프를 모아보세요",
      steps: ["대전예술의전당", "대전과학관", "추가 문화공간 3곳"],
      completed: 1,
      total: 5,
    },
  ];

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>📚 스탬프북</PageTitle>
        <PageSubtitle>수집한 스탬프를 확인하고 쿠폰까지 한눈에!</PageSubtitle>
      </PageHeader>

      {/* Progress Section */}
      <ProgressSection>
        <ProgressTitle>🎯 전체 수집 현황</ProgressTitle>
        <ProgressText>
          {collectedStamps} / {totalStamps} 스탬프 수집 완료
        </ProgressText>
        <ProgressBar>
          <ProgressFill progress={progress} />
        </ProgressBar>
        <CouponStatus>
          {remainingStamps > 0
            ? `🎁 쿠폰 발급까지 ${remainingStamps}개 남았습니다!`
            : "🎉 축하합니다! 쿠폰을 발급받을 수 있습니다!"}
        </CouponStatus>
      </ProgressSection>

      {/* Stamps Grid */}
      <StampsSection>
        <SectionTitle>📌 수집 현황</SectionTitle>
        <StampsGrid>
          {stamps.map((stamp) => (
            <StampCard key={stamp.id} collected={stamp.collected}>
              {stamp.badge && <Badge>🔥</Badge>}
              <StampIcon collected={stamp.collected}>{stamp.icon}</StampIcon>
              <StampName collected={stamp.collected}>{stamp.name}</StampName>
              <StampCategory>{stamp.category}</StampCategory>
              <StampStatus>
                {stamp.collected ? "✅ 수집 완료" : "⭕ 미수집"}
              </StampStatus>
              {stamp.collected && <StampDate>수집일: {stamp.date}</StampDate>}
              <CollectButton
                to={`/places/${stamp.id}`}
                collected={stamp.collected}
              >
                {stamp.collected ? "상세보기" : "방문하기"}
              </CollectButton>
            </StampCard>
          ))}
        </StampsGrid>
      </StampsSection>

      {/* Course Section */}
      <CourseSection>
        <SectionTitle>🌟 코스별 달성도</SectionTitle>
        {courses.map((course) => (
          <CourseCard key={course.id}>
            <CourseTitle>{course.name}</CourseTitle>
            <p>{course.description}</p>
            <CourseProgress>
              진행률: {course.completed} / {course.total} (
              {Math.round((course.completed / course.total) * 100)}%)
            </CourseProgress>
            <CourseSteps>
              {course.steps.map((step, index) => (
                <Step key={index} completed={index < course.completed}>
                  {step}
                </Step>
              ))}
            </CourseSteps>
          </CourseCard>
        ))}
      </CourseSection>
    </PageContainer>
  );
};

export default StampBookPage;
