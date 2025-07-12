import React, { useState } from "react";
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

const FilterRow = styled.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  align-items: center;
`;

const FilterButton = styled.button`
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

const SortSelect = styled.select`
  padding: 0.5rem 1rem;
  border: 2px solid #bdc3c7;
  border-radius: 10px;
  background: white;
  color: #2c3e50;
  font-weight: bold;
`;

// Reviews Grid
const ReviewsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 2rem;
`;

const ReviewCard = styled.div`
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

const ReviewHeader = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
`;

const ReviewPlace = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
`;

const ReviewAuthor = styled.div`
  opacity: 0.9;
  font-size: 0.9rem;
`;

const ReviewContent = styled.div`
  padding: 1.5rem;
`;

const ReviewRating = styled.div`
  color: #f39c12;
  font-size: 1.1rem;
  margin-bottom: 1rem;
`;

const ReviewText = styled.p`
  color: #7f8c8d;
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const ReviewImage = styled.div`
  width: 100%;
  height: 200px;
  background: #f8f9fa;
  border: 2px dashed #bdc3c7;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #95a5a6;
  margin-bottom: 1rem;
`;

const ReviewFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background: #f8f9fa;
  border-top: 1px solid #ecf0f1;
`;

const ReviewDate = styled.div`
  color: #95a5a6;
  font-size: 0.9rem;
`;

const ReviewActions = styled.div`
  display: flex;
  gap: 1rem;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  color: #7f8c8d;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 5px;
  transition: all 0.3s ease;

  &:hover {
    background: #ecf0f1;
    color: #2c3e50;
  }
`;

const CommentSection = styled.div`
  padding: 1rem 1.5rem;
  background: #f8f9fa;
  border-top: 1px solid #ecf0f1;
`;

const CommentInput = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const CommentField = styled.input`
  flex: 1;
  padding: 0.8rem;
  border: 2px solid #ecf0f1;
  border-radius: 10px;
  font-size: 0.9rem;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const CommentButton = styled.button`
  background: #3498db;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;

  &:hover {
    background: #2980b9;
  }
`;

const CommentsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Comment = styled.div`
  background: white;
  padding: 0.8rem;
  border-radius: 8px;
  font-size: 0.9rem;

  .author {
    font-weight: bold;
    color: #2c3e50;
    margin-bottom: 0.3rem;
  }

  .text {
    color: #7f8c8d;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #7f8c8d;

  .icon {
    font-size: 4rem;
    margin-bottom: 1rem;
  }

  h3 {
    color: #2c3e50;
    margin-bottom: 1rem;
  }
`;

const ReviewPage = () => {
  const [selectedPlace, setSelectedPlace] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [showComments, setShowComments] = useState({});

  const places = [
    { id: "all", name: "전체" },
    { id: "sungshimdang", name: "성심당 본점" },
    { id: "science", name: "대전과학관" },
    { id: "art", name: "대전예술의전당" },
    { id: "food", name: "대전맛집 거리" },
    { id: "photo", name: "대전포토존" },
  ];

  const reviews = [
    {
      id: 1,
      place: "성심당 본점",
      placeId: "sungshimdang",
      author: "김대전",
      rating: 5,
      text: "신선한 빵과 케이크가 정말 맛있어요! 스탬프도 받을 수 있어서 좋았습니다. 특히 크로아상이 정말 맛있어요.",
      date: "2024-01-15",
      likes: 12,
      comments: [
        { id: 1, author: "이여행", text: "저도 가봤는데 정말 맛있어요!" },
        { id: 2, author: "박관광", text: "다음에 또 가고 싶어요." },
      ],
    },
    {
      id: 2,
      place: "대전과학관",
      placeId: "science",
      author: "이여행",
      rating: 4,
      text: "가족과 함께 방문했는데 아이들이 정말 좋아했어요. 과학 체험도 재미있고 스탬프도 받을 수 있어서 좋았습니다.",
      date: "2024-01-12",
      likes: 8,
      comments: [
        { id: 1, author: "김대전", text: "아이들과 가기 좋은 곳이네요!" },
      ],
    },
    {
      id: 3,
      place: "대전예술의전당",
      placeId: "art",
      author: "박관광",
      rating: 5,
      text: "아름다운 예술 작품들을 감상할 수 있어서 좋았습니다. 전시도 훌륭하고 스탬프도 받을 수 있어서 만족스러워요.",
      date: "2024-01-10",
      likes: 15,
      comments: [],
    },
    {
      id: 4,
      place: "대전맛집 거리",
      placeId: "food",
      author: "최미식",
      rating: 4,
      text: "다양한 맛집들이 있어서 좋았어요. 특히 대전 특색 음식들을 맛볼 수 있어서 좋았습니다.",
      date: "2024-01-08",
      likes: 6,
      comments: [
        { id: 1, author: "김대전", text: "어떤 맛집을 추천하시나요?" },
        { id: 2, author: "최미식", text: "대전 칼국수가 정말 맛있어요!" },
      ],
    },
    {
      id: 5,
      place: "대전포토존",
      placeId: "photo",
      author: "사진작가",
      rating: 5,
      text: "아름다운 사진을 찍을 수 있는 포토존이에요. 스탬프도 받을 수 있어서 좋았습니다.",
      date: "2024-01-05",
      likes: 20,
      comments: [{ id: 1, author: "김대전", text: "사진이 정말 예쁘네요!" }],
    },
  ];

  const filteredReviews = reviews.filter(
    (review) => selectedPlace === "all" || review.placeId === selectedPlace
  );

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case "recent":
        return new Date(b.date) - new Date(a.date);
      case "rating":
        return b.rating - a.rating;
      case "likes":
        return b.likes - a.likes;
      default:
        return 0;
    }
  });

  const handleLike = (reviewId) => {
    console.log(`후기 ${reviewId} 좋아요`);
  };

  const handleComment = (reviewId) => {
    setShowComments((prev) => ({
      ...prev,
      [reviewId]: !prev[reviewId],
    }));
  };

  const handleAddComment = (reviewId) => {
    console.log(`후기 ${reviewId}에 댓글 추가`);
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>💬 후기</PageTitle>
        <PageSubtitle>
          다른 사용자들의 대전 스탬프 투어 후기를 확인해보세요!
        </PageSubtitle>
      </PageHeader>

      {/* Filter Section */}
      <FilterSection>
        <FilterTitle>필터 및 정렬</FilterTitle>
        <FilterRow>
          <span>장소:</span>
          {places.map((place) => (
            <FilterButton
              key={place.id}
              active={selectedPlace === place.id}
              onClick={() => setSelectedPlace(place.id)}
            >
              {place.name}
            </FilterButton>
          ))}
        </FilterRow>
        <FilterRow>
          <span>정렬:</span>
          <SortSelect
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recent">최신순</option>
            <option value="rating">평점순</option>
            <option value="likes">좋아요순</option>
          </SortSelect>
        </FilterRow>
      </FilterSection>

      {/* Reviews Grid */}
      {sortedReviews.length > 0 ? (
        <ReviewsGrid>
          {sortedReviews.map((review) => (
            <ReviewCard key={review.id}>
              <ReviewHeader>
                <ReviewPlace>{review.place}</ReviewPlace>
                <ReviewAuthor>by {review.author}</ReviewAuthor>
              </ReviewHeader>

              <ReviewContent>
                <ReviewRating>{"⭐".repeat(review.rating)}</ReviewRating>
                <ReviewText>{review.text}</ReviewText>
                <ReviewImage>📸</ReviewImage>
              </ReviewContent>

              <ReviewFooter>
                <ReviewDate>{review.date}</ReviewDate>
                <ReviewActions>
                  <ActionButton onClick={() => handleLike(review.id)}>
                    ❤️ {review.likes}
                  </ActionButton>
                  <ActionButton onClick={() => handleComment(review.id)}>
                    💬 {review.comments.length}
                  </ActionButton>
                </ReviewActions>
              </ReviewFooter>

              {showComments[review.id] && (
                <CommentSection>
                  <CommentInput>
                    <CommentField placeholder="댓글을 입력하세요..." />
                    <CommentButton onClick={() => handleAddComment(review.id)}>
                      댓글
                    </CommentButton>
                  </CommentInput>
                  <CommentsList>
                    {review.comments.map((comment) => (
                      <Comment key={comment.id}>
                        <div className="author">{comment.author}</div>
                        <div className="text">{comment.text}</div>
                      </Comment>
                    ))}
                  </CommentsList>
                </CommentSection>
              )}
            </ReviewCard>
          ))}
        </ReviewsGrid>
      ) : (
        <EmptyState>
          <div className="icon">💬</div>
          <h3>후기가 없습니다</h3>
          <p>첫 번째 후기를 작성해보세요!</p>
        </EmptyState>
      )}
    </PageContainer>
  );
};

export default ReviewPage;
