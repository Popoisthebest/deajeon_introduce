import React from "react";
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

// Profile Section
const ProfileSection = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  text-align: center;
  margin-bottom: 3rem;
`;

const ProfileAvatar = styled.div`
  width: 100px;
  height: 100px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  margin: 0 auto 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
`;

const ProfileName = styled.h2`
  font-size: 2rem;
  margin-bottom: 0.5rem;
`;

const ProfileLevel = styled.div`
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 1rem;
`;

const ProfileStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.2);
  padding: 1rem;
  border-radius: 15px;

  .value {
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 0.5rem;
  }

  .label {
    opacity: 0.9;
    font-size: 0.9rem;
  }
`;

// Content Grid
const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const Section = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h3`
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
`;

// Timeline
const Timeline = styled.div`
  position: relative;

  &::before {
    content: "";
    position: absolute;
    left: 20px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: #ecf0f1;
  }
`;

const TimelineItem = styled.div`
  position: relative;
  margin-bottom: 2rem;
  padding-left: 60px;

  &::before {
    content: "";
    position: absolute;
    left: 12px;
    top: 0;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #3498db;
    border: 3px solid white;
    box-shadow: 0 0 0 3px #ecf0f1;
  }
`;

const TimelineDate = styled.div`
  color: #7f8c8d;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
`;

const TimelineTitle = styled.div`
  color: #2c3e50;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const TimelineDescription = styled.div`
  color: #7f8c8d;
  font-size: 0.9rem;
`;

// Badges
const BadgesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
`;

const BadgeCard = styled.div`
  background: ${(props) => (props.earned ? "#f8f9fa" : "#ecf0f1")};
  border: 2px solid ${(props) => (props.earned ? "#27ae60" : "#bdc3c7")};
  border-radius: 15px;
  padding: 1rem;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const BadgeIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 0.5rem;
  opacity: ${(props) => (props.earned ? 1 : 0.5)};
  filter: ${(props) => (props.earned ? "none" : "grayscale(100%)")};
`;

const BadgeName = styled.div`
  font-size: 0.9rem;
  font-weight: bold;
  color: ${(props) => (props.earned ? "#2c3e50" : "#95a5a6")};
`;

// Reviews
const ReviewsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ReviewCard = styled.div`
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 10px;
  border-left: 4px solid #e74c3c;
`;

const ReviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const ReviewPlace = styled.div`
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

const ReviewDate = styled.div`
  color: #95a5a6;
  font-size: 0.8rem;
`;

// Sidebar
const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const MyPage = () => {
  const user = {
    name: "김대전",
    level: "탐험가 Lv.3",
    avatar: "👤",
  };

  const stats = {
    totalStamps: 12,
    totalPlaces: 8,
    totalReviews: 5,
    totalCoupons: 2,
  };

  const timeline = [
    {
      id: 1,
      date: "2024-01-15",
      title: "성심당 본점 방문",
      description: "스탬프 수집 완료",
    },
    {
      id: 2,
      date: "2024-01-12",
      title: "대전맛집 거리 방문",
      description: "스탬프 수집 완료",
    },
    {
      id: 3,
      date: "2024-01-10",
      title: "대전예술의전당 방문",
      description: "스탬프 수집 완료",
    },
    {
      id: 4,
      date: "2024-01-08",
      title: "대전과학관 방문",
      description: "스탬프 수집 완료",
    },
  ];

  const badges = [
    { id: 1, name: "첫 방문", icon: "🎯", earned: true },
    { id: 2, name: "미식가", icon: "🍜", earned: true },
    { id: 3, name: "문화인", icon: "🎨", earned: true },
    { id: 4, name: "탐험가", icon: "🗺️", earned: false },
    { id: 5, name: "사진작가", icon: "📸", earned: false },
    { id: 6, name: "과학자", icon: "🔬", earned: false },
  ];

  const reviews = [
    {
      id: 1,
      place: "성심당 본점",
      rating: 5,
      text: "신선한 빵과 케이크가 정말 맛있어요!",
      date: "2024-01-15",
    },
    {
      id: 2,
      place: "대전맛집 거리",
      rating: 4,
      text: "다양한 맛집들이 있어서 좋았어요.",
      date: "2024-01-12",
    },
    {
      id: 3,
      place: "대전예술의전당",
      rating: 5,
      text: "아름다운 예술 작품들을 감상할 수 있어서 좋았습니다.",
      date: "2024-01-10",
    },
  ];

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>👤 마이페이지</PageTitle>
        <PageSubtitle>나의 대전 스탬프 투어 기록을 확인해보세요!</PageSubtitle>
      </PageHeader>

      {/* Profile Section */}
      <ProfileSection>
        <ProfileAvatar>{user.avatar}</ProfileAvatar>
        <ProfileName>{user.name}</ProfileName>
        <ProfileLevel>{user.level}</ProfileLevel>
        <ProfileStats>
          <StatCard>
            <div className="value">{stats.totalStamps}</div>
            <div className="label">수집한 스탬프</div>
          </StatCard>
          <StatCard>
            <div className="value">{stats.totalPlaces}</div>
            <div className="label">방문한 장소</div>
          </StatCard>
          <StatCard>
            <div className="value">{stats.totalReviews}</div>
            <div className="label">작성한 후기</div>
          </StatCard>
          <StatCard>
            <div className="value">{stats.totalCoupons}</div>
            <div className="label">받은 쿠폰</div>
          </StatCard>
        </ProfileStats>
      </ProfileSection>

      <ContentGrid>
        <MainContent>
          {/* Timeline Section */}
          <Section>
            <SectionTitle>📅 방문 기록</SectionTitle>
            <Timeline>
              {timeline.map((item) => (
                <TimelineItem key={item.id}>
                  <TimelineDate>{item.date}</TimelineDate>
                  <TimelineTitle>{item.title}</TimelineTitle>
                  <TimelineDescription>{item.description}</TimelineDescription>
                </TimelineItem>
              ))}
            </Timeline>
          </Section>

          {/* Reviews Section */}
          <Section>
            <SectionTitle>💬 내가 작성한 후기</SectionTitle>
            <ReviewsList>
              {reviews.map((review) => (
                <ReviewCard key={review.id}>
                  <ReviewHeader>
                    <ReviewPlace>{review.place}</ReviewPlace>
                    <ReviewRating>{"⭐".repeat(review.rating)}</ReviewRating>
                  </ReviewHeader>
                  <ReviewText>{review.text}</ReviewText>
                  <ReviewDate>{review.date}</ReviewDate>
                </ReviewCard>
              ))}
            </ReviewsList>
          </Section>
        </MainContent>

        <Sidebar>
          {/* Badges Section */}
          <Section>
            <SectionTitle>🏆 수집한 뱃지</SectionTitle>
            <BadgesGrid>
              {badges.map((badge) => (
                <BadgeCard key={badge.id} earned={badge.earned}>
                  <BadgeIcon earned={badge.earned}>{badge.icon}</BadgeIcon>
                  <BadgeName earned={badge.earned}>{badge.name}</BadgeName>
                </BadgeCard>
              ))}
            </BadgesGrid>
          </Section>

          {/* Settings Section */}
          <Section>
            <SectionTitle>⚙️ 설정</SectionTitle>
            <div style={{ color: "#7f8c8d" }}>
              <p>
                <strong>알림 설정:</strong> 활성화
              </p>
              <p>
                <strong>위치 권한:</strong> 허용
              </p>
              <p>
                <strong>언어:</strong> 한국어
              </p>
              <p>
                <strong>테마:</strong> 라이트
              </p>
            </div>
          </Section>
        </Sidebar>
      </ContentGrid>
    </PageContainer>
  );
};

export default MyPage;
