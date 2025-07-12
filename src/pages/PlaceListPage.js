import React, { useState } from "react";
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

// Filter Section
const FilterSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const FilterTitle = styled.h3`
  color: #2c3e50;
  margin-bottom: 1rem;
`;

const CategoryFilter = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const CategoryButton = styled.button`
  padding: 0.8rem 1.5rem;
  border: 2px solid #3498db;
  background: ${(props) => (props.active ? "#3498db" : "white")};
  color: ${(props) => (props.active ? "white" : "#3498db")};
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: bold;

  &:hover {
    background: #3498db;
    color: white;
  }
`;

const SortFilter = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const SortSelect = styled.select`
  padding: 0.5rem 1rem;
  border: 2px solid #bdc3c7;
  border-radius: 10px;
  background: white;
  color: #2c3e50;
  font-weight: bold;
`;

// Places Grid
const PlacesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
`;

const PlaceCard = styled.div`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  }
`;

const PlaceImage = styled.div`
  height: 200px;
  background: #ddd;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #95a5a6;
  position: relative;
`;

const PlaceBadge = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: ${(props) => {
    switch (props.type) {
      case "hot":
        return "#e74c3c";
      case "recommended":
        return "#f39c12";
      case "new":
        return "#27ae60";
      default:
        return "#3498db";
    }
  }};
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: bold;
`;

const PlaceContent = styled.div`
  padding: 1.5rem;
`;

const PlaceTitle = styled.h3`
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1.2rem;
`;

const PlaceCategory = styled.span`
  color: #3498db;
  font-size: 0.9rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  display: block;
`;

const PlaceDescription = styled.p`
  color: #7f8c8d;
  line-height: 1.5;
  margin-bottom: 1rem;
`;

const PlaceStats = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const PlaceRating = styled.div`
  color: #f39c12;
  font-weight: bold;
`;

const PlaceReviews = styled.div`
  color: #95a5a6;
  font-size: 0.9rem;
`;

const PlaceMission = styled.div`
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 10px;
  margin-bottom: 1rem;
  border-left: 4px solid #27ae60;
`;

const MissionText = styled.p`
  color: #2c3e50;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const MissionDetail = styled.span`
  color: #7f8c8d;
  font-size: 0.9rem;
`;

const StampStatus = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const StampCount = styled.div`
  color: #e74c3c;
  font-weight: bold;
  font-size: 1.1rem;
`;

const StampProgress = styled.div`
  width: 100px;
  height: 8px;
  background: #ecf0f1;
  border-radius: 4px;
  overflow: hidden;
`;

const StampProgressBar = styled.div`
  height: 100%;
  background: #27ae60;
  width: ${(props) => props.progress}%;
  transition: width 0.3s ease;
`;

const ViewButton = styled(Link)`
  display: block;
  background: #3498db;
  color: white;
  text-align: center;
  padding: 0.8rem;
  border-radius: 10px;
  text-decoration: none;
  font-weight: bold;
  transition: all 0.3s ease;

  &:hover {
    background: #2980b9;
  }
`;

const PlaceListPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");

  const categories = [
    { id: "all", name: "전체", icon: "🏠" },
    { id: "food", name: "미식", icon: "🍜" },
    { id: "science", name: "과학", icon: "🔬" },
    { id: "art", name: "예술", icon: "🎨" },
    { id: "photo", name: "포토존", icon: "📸" },
    { id: "experience", name: "체험", icon: "🎯" },
  ];

  const places = [
    {
      id: 1,
      name: "성심당 본점",
      category: "food",
      description: "대전의 대표 베이커리, 신선한 빵과 케이크로 유명합니다.",
      rating: 4.8,
      reviews: 120,
      mission: "방문하기",
      missionDetail: "매장 방문만으로 스탬프 지급",
      stampProgress: 100,
      badge: "hot",
    },
    {
      id: 2,
      name: "대전과학관",
      category: "science",
      description: "과학의 모든 것을 체험할 수 있는 대전의 대표 과학관입니다.",
      rating: 4.6,
      reviews: 89,
      mission: "체험하기",
      missionDetail: "과학 체험 프로그램 참여 후 스탬프 지급",
      stampProgress: 0,
      badge: "recommended",
    },
    {
      id: 3,
      name: "대전예술의전당",
      category: "art",
      description: "다양한 예술 공연과 전시를 감상할 수 있는 문화 공간입니다.",
      rating: 4.7,
      reviews: 67,
      mission: "관람하기",
      missionDetail: "전시 관람 후 스탬프 지급",
      stampProgress: 0,
      badge: null,
    },
    {
      id: 4,
      name: "대전맛집 거리",
      category: "food",
      description: "대전의 다양한 맛집들이 모여있는 거리입니다.",
      rating: 4.5,
      reviews: 156,
      mission: "시식하기",
      missionDetail: "맛집에서 식사 후 스탬프 지급",
      stampProgress: 0,
      badge: "hot",
    },
    {
      id: 5,
      name: "대전포토존",
      category: "photo",
      description: "아름다운 사진을 찍을 수 있는 포토존입니다.",
      rating: 4.4,
      reviews: 45,
      mission: "사진찍기",
      missionDetail: "포토존에서 사진 촬영 후 스탬프 지급",
      stampProgress: 0,
      badge: "new",
    },
    {
      id: 6,
      name: "대전체험관",
      category: "experience",
      description: "다양한 체험 프로그램을 즐길 수 있는 공간입니다.",
      rating: 4.3,
      reviews: 78,
      mission: "체험하기",
      missionDetail: "체험 프로그램 참여 후 스탬프 지급",
      stampProgress: 0,
      badge: null,
    },
  ];

  const getCategoryIcon = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.icon : "🏠";
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.name : "기타";
  };

  const filteredPlaces = places.filter(
    (place) => selectedCategory === "all" || place.category === selectedCategory
  );

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>📍 장소 찾기</PageTitle>
        <PageSubtitle>
          대전의 다양한 장소를 방문하고 스탬프를 모아보세요!
        </PageSubtitle>
      </PageHeader>

      <FilterSection>
        <FilterTitle>카테고리 필터</FilterTitle>
        <CategoryFilter>
          {categories.map((category) => (
            <CategoryButton
              key={category.id}
              active={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.icon} {category.name}
            </CategoryButton>
          ))}
        </CategoryFilter>

        <SortFilter>
          <span>정렬:</span>
          <SortSelect
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="popular">인기순</option>
            <option value="distance">거리순</option>
            <option value="completion">완료율 높은 순</option>
          </SortSelect>
        </SortFilter>
      </FilterSection>

      <PlacesGrid>
        {filteredPlaces.map((place) => (
          <PlaceCard key={place.id}>
            <PlaceImage>
              {getCategoryIcon(place.category)}
              {place.badge && (
                <PlaceBadge type={place.badge}>
                  {place.badge === "hot" && "🔥 핫플레이스"}
                  {place.badge === "recommended" && "⭐ 추천"}
                  {place.badge === "new" && "🆕 신규"}
                </PlaceBadge>
              )}
            </PlaceImage>

            <PlaceContent>
              <PlaceTitle>{place.name}</PlaceTitle>
              <PlaceCategory>
                {getCategoryIcon(place.category)}{" "}
                {getCategoryName(place.category)}
              </PlaceCategory>
              <PlaceDescription>{place.description}</PlaceDescription>

              <PlaceStats>
                <PlaceRating>⭐ {place.rating}</PlaceRating>
                <PlaceReviews>후기 {place.reviews}개</PlaceReviews>
              </PlaceStats>

              <PlaceMission>
                <MissionText>🎯 {place.mission}</MissionText>
                <MissionDetail>{place.missionDetail}</MissionDetail>
              </PlaceMission>

              <StampStatus>
                <StampCount>
                  {place.stampProgress > 0 ? "✅ 스탬프 획득" : "⭕ 미획득"}
                </StampCount>
                <StampProgress>
                  <StampProgressBar progress={place.stampProgress} />
                </StampProgress>
              </StampStatus>

              <ViewButton to={`/places/${place.id}`}>자세히 보기</ViewButton>
            </PlaceContent>
          </PlaceCard>
        ))}
      </PlacesGrid>
    </PageContainer>
  );
};

export default PlaceListPage;
