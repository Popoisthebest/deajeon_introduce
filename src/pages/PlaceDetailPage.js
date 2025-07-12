import React, { useState } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";

const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const PlaceHeader = styled.div`
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const PlaceImage = styled.div`
  height: 300px;
  background: #ddd;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 5rem;
  color: #95a5a6;
  position: relative;
`;

const PlaceInfo = styled.div`
  padding: 2rem;
`;

const PlaceTitle = styled.h1`
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
`;

const PlaceCategory = styled.div`
  color: #3498db;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const PlaceDescription = styled.p`
  color: #7f8c8d;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const PlaceStats = styled.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 1.5rem;
`;

const Stat = styled.div`
  text-align: center;

  .value {
    font-size: 1.5rem;
    font-weight: bold;
    color: #2c3e50;
  }

  .label {
    color: #7f8c8d;
    font-size: 0.9rem;
  }
`;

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

const SectionTitle = styled.h2`
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
`;

const MissionCard = styled.div`
  background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
  color: white;
  padding: 2rem;
  border-radius: 15px;
  margin-bottom: 1.5rem;
`;

const MissionTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 1rem;
`;

const MissionSteps = styled.div`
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
`;

const MapContainer = styled.div`
  height: 300px;
  background: #f8f9fa;
  border: 2px dashed #bdc3c7;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #95a5a6;
`;

const ReviewsSection = styled.div`
  margin-top: 1.5rem;
`;

const ReviewCard = styled.div`
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 10px;
  margin-bottom: 1rem;
  border-left: 4px solid #e74c3c;
`;

const ReviewHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
`;

const ReviewAvatar = styled.div`
  width: 40px;
  height: 40px;
  background: #ddd;
  border-radius: 50%;
  margin-right: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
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
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const StampStatus = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const StampIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: ${(props) => (props.collected ? 1 : 0.5)};
  filter: ${(props) => (props.collected ? "none" : "grayscale(100%)")};
`;

const StampButton = styled.button`
  width: 100%;
  background: ${(props) => (props.collected ? "#27ae60" : "#3498db")};
  color: white;
  padding: 1rem;
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;

  &:hover {
    background: ${(props) => (props.collected ? "#229954" : "#2980b9")};
  }
`;

const PlaceDetailPage = () => {
  const { id } = useParams();
  const [stampCollected, setStampCollected] = useState(false);

  // 실제로는 API에서 데이터를 가져와야 함
  const place = {
    id: id,
    name: "성심당 본점",
    category: "🍞 미식",
    description:
      "대전의 대표 베이커리, 신선한 빵과 케이크로 유명합니다. 1956년 설립된 이래 대전 시민들의 사랑을 받고 있는 전통 베이커리입니다.",
    rating: 4.8,
    reviews: 120,
    address: "대전광역시 중구 중앙로 123",
    hours: "07:00 - 22:00",
    phone: "042-123-4567",
    mission: "방문하기",
    missionDetail: "매장 방문만으로 스탬프 지급",
    missionSteps: ["1. 매장 방문", "2. 스탬프 수집", "3. 완료!"],
  };

  const reviews = [
    {
      id: 1,
      author: "김대전",
      rating: 5,
      text: "신선한 빵과 케이크가 정말 맛있어요! 스탬프도 받을 수 있어서 좋았습니다.",
    },
    {
      id: 2,
      author: "이여행",
      rating: 4,
      text: "전통 베이커리의 맛을 느낄 수 있는 곳이에요. 가족과 함께 방문하기 좋습니다.",
    },
    {
      id: 3,
      author: "박관광",
      rating: 5,
      text: "대전의 대표 맛집! 스탬프 투어 덕분에 방문하게 되었는데 정말 만족스러워요.",
    },
  ];

  const handleCollectStamp = () => {
    setStampCollected(true);
    // 실제로는 API 호출
    console.log("스탬프 수집 완료!");
  };

  return (
    <PageContainer>
      <PlaceHeader>
        <PlaceImage>🍞</PlaceImage>
        <PlaceInfo>
          <PlaceTitle>{place.name}</PlaceTitle>
          <PlaceCategory>{place.category}</PlaceCategory>
          <PlaceDescription>{place.description}</PlaceDescription>
          <PlaceStats>
            <Stat>
              <div className="value">⭐ {place.rating}</div>
              <div className="label">평점</div>
            </Stat>
            <Stat>
              <div className="value">{place.reviews}</div>
              <div className="label">후기</div>
            </Stat>
            <Stat>
              <div className="value">📍 0.5km</div>
              <div className="label">거리</div>
            </Stat>
          </PlaceStats>
        </PlaceInfo>
      </PlaceHeader>

      <ContentGrid>
        <MainContent>
          {/* Mission Section */}
          <Section>
            <SectionTitle>🎯 미션 정보</SectionTitle>
            <MissionCard>
              <MissionTitle>{place.mission}</MissionTitle>
              <p>{place.missionDetail}</p>
              <MissionSteps>
                {place.missionSteps.map((step, index) => (
                  <Step key={index}>{step}</Step>
                ))}
              </MissionSteps>
            </MissionCard>
          </Section>

          {/* Map Section */}
          <Section>
            <SectionTitle>📍 위치</SectionTitle>
            <MapContainer>🗺️ 지도 영역</MapContainer>
            <div style={{ marginTop: "1rem", color: "#7f8c8d" }}>
              <p>
                <strong>주소:</strong> {place.address}
              </p>
              <p>
                <strong>운영시간:</strong> {place.hours}
              </p>
              <p>
                <strong>연락처:</strong> {place.phone}
              </p>
            </div>
          </Section>

          {/* Reviews Section */}
          <Section>
            <SectionTitle>💬 후기</SectionTitle>
            <ReviewsSection>
              {reviews.map((review) => (
                <ReviewCard key={review.id}>
                  <ReviewHeader>
                    <ReviewAvatar>👤</ReviewAvatar>
                    <ReviewInfo>
                      <ReviewAuthor>{review.author}</ReviewAuthor>
                      <ReviewRating>{"⭐".repeat(review.rating)}</ReviewRating>
                    </ReviewInfo>
                  </ReviewHeader>
                  <ReviewText>{review.text}</ReviewText>
                </ReviewCard>
              ))}
            </ReviewsSection>
          </Section>
        </MainContent>

        <Sidebar>
          {/* Stamp Status */}
          <StampStatus>
            <StampIcon collected={stampCollected}>🍞</StampIcon>
            <h3>{place.name}</h3>
            <p>{stampCollected ? "✅ 스탬프 수집 완료" : "⭕ 스탬프 미수집"}</p>
            <StampButton
              collected={stampCollected}
              onClick={handleCollectStamp}
              disabled={stampCollected}
            >
              {stampCollected ? "수집 완료" : "스탬프 수집하기"}
            </StampButton>
          </StampStatus>

          {/* Quick Info */}
          <Section>
            <SectionTitle>ℹ️ 정보</SectionTitle>
            <div style={{ color: "#7f8c8d" }}>
              <p>
                <strong>카테고리:</strong> {place.category}
              </p>
              <p>
                <strong>평점:</strong> ⭐ {place.rating}
              </p>
              <p>
                <strong>후기:</strong> {place.reviews}개
              </p>
              <p>
                <strong>거리:</strong> 0.5km
              </p>
            </div>
          </Section>
        </Sidebar>
      </ContentGrid>
    </PageContainer>
  );
};

export default PlaceDetailPage;
