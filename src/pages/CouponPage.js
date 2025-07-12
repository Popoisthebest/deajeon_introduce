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

// Coupon Stats Section
const StatsSection = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  text-align: center;
  margin-bottom: 3rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.2);
  padding: 1.5rem;
  border-radius: 15px;

  h3 {
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }

  p {
    opacity: 0.9;
  }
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

const FilterButtons = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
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

// Coupons Grid
const CouponsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
`;

const CouponCard = styled.div`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 3px solid
    ${(props) => {
      if (props.expired) return "#e74c3c";
      if (props.used) return "#95a5a6";
      return "#27ae60";
    }};

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  }
`;

const CouponHeader = styled.div`
  background: ${(props) => {
    if (props.expired) return "#e74c3c";
    if (props.used) return "#95a5a6";
    return "#27ae60";
  }};
  color: white;
  padding: 1.5rem;
  text-align: center;
`;

const CouponTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
`;

const CouponValue = styled.div`
  font-size: 1.1rem;
  opacity: 0.9;
`;

const CouponContent = styled.div`
  padding: 2rem;
`;

const CouponDescription = styled.p`
  color: #7f8c8d;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const CouponDetails = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const DetailItem = styled.div`
  text-align: center;

  .label {
    color: #95a5a6;
    font-size: 0.9rem;
    margin-bottom: 0.3rem;
  }

  .value {
    color: #2c3e50;
    font-weight: bold;
  }
`;

const QRCode = styled.div`
  width: 120px;
  height: 120px;
  background: #f8f9fa;
  border: 2px dashed #bdc3c7;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  font-size: 2rem;
  color: #95a5a6;
`;

const CouponStatus = styled.div`
  text-align: center;
  padding: 1rem;
  border-radius: 10px;
  font-weight: bold;
  margin-bottom: 1rem;
  background: ${(props) => {
    if (props.expired) return "#fdf2f2";
    if (props.used) return "#f8f9fa";
    return "#f0f9ff";
  }};
  color: ${(props) => {
    if (props.expired) return "#e74c3c";
    if (props.used) return "#95a5a6";
    return "#27ae60";
  }};
`;

const UseButton = styled.button`
  width: 100%;
  background: ${(props) => {
    if (props.expired || props.used) return "#bdc3c7";
    return "#3498db";
  }};
  color: white;
  padding: 1rem;
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: ${(props) =>
    props.expired || props.used ? "not-allowed" : "pointer"};
  transition: all 0.3s ease;

  &:hover {
    background: ${(props) => {
      if (props.expired || props.used) return "#bdc3c7";
      return "#2980b9";
    }};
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

const CouponPage = () => {
  const [filter, setFilter] = useState("all");

  const coupons = [
    {
      id: 1,
      title: "성심당 본점 쿠폰",
      value: "5,000원 할인",
      description: "성심당 본점에서 사용 가능한 할인 쿠폰입니다.",
      issuedDate: "2024-01-15",
      expiryDate: "2024-02-15",
      status: "available",
      qrCode: "QR001",
    },
    {
      id: 2,
      title: "성심당 지점 쿠폰",
      value: "3,000원 할인",
      description: "성심당 모든 지점에서 사용 가능한 할인 쿠폰입니다.",
      issuedDate: "2024-01-10",
      expiryDate: "2024-02-10",
      status: "used",
      qrCode: "QR002",
    },
    {
      id: 3,
      title: "성심당 특별 쿠폰",
      value: "10,000원 할인",
      description: "성심당에서 사용 가능한 특별 할인 쿠폰입니다.",
      issuedDate: "2024-01-05",
      expiryDate: "2024-01-20",
      status: "expired",
      qrCode: "QR003",
    },
  ];

  const stats = {
    total: coupons.length,
    available: coupons.filter((c) => c.status === "available").length,
    used: coupons.filter((c) => c.status === "used").length,
    expired: coupons.filter((c) => c.status === "expired").length,
  };

  const filteredCoupons = coupons.filter((coupon) => {
    if (filter === "all") return true;
    if (filter === "available") return coupon.status === "available";
    if (filter === "used") return coupon.status === "used";
    if (filter === "expired") return coupon.status === "expired";
    return true;
  });

  const getStatusText = (status) => {
    switch (status) {
      case "available":
        return "사용 가능";
      case "used":
        return "사용 완료";
      case "expired":
        return "만료됨";
      default:
        return "알 수 없음";
    }
  };

  const handleUseCoupon = (couponId) => {
    // 쿠폰 사용 로직
    console.log(`쿠폰 ${couponId} 사용`);
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>🎁 쿠폰함</PageTitle>
        <PageSubtitle>
          수집한 스탬프로 받은 쿠폰을 확인하고 사용해보세요!
        </PageSubtitle>
      </PageHeader>

      {/* Stats Section */}
      <StatsSection>
        <h2>📊 쿠폰 현황</h2>
        <StatsGrid>
          <StatCard>
            <h3>{stats.total}</h3>
            <p>전체 쿠폰</p>
          </StatCard>
          <StatCard>
            <h3>{stats.available}</h3>
            <p>사용 가능</p>
          </StatCard>
          <StatCard>
            <h3>{stats.used}</h3>
            <p>사용 완료</p>
          </StatCard>
          <StatCard>
            <h3>{stats.expired}</h3>
            <p>만료됨</p>
          </StatCard>
        </StatsGrid>
      </StatsSection>

      {/* Filter Section */}
      <FilterSection>
        <FilterTitle>필터</FilterTitle>
        <FilterButtons>
          <FilterButton
            active={filter === "all"}
            onClick={() => setFilter("all")}
          >
            전체 ({stats.total})
          </FilterButton>
          <FilterButton
            active={filter === "available"}
            onClick={() => setFilter("available")}
          >
            사용 가능 ({stats.available})
          </FilterButton>
          <FilterButton
            active={filter === "used"}
            onClick={() => setFilter("used")}
          >
            사용 완료 ({stats.used})
          </FilterButton>
          <FilterButton
            active={filter === "expired"}
            onClick={() => setFilter("expired")}
          >
            만료됨 ({stats.expired})
          </FilterButton>
        </FilterButtons>
      </FilterSection>

      {/* Coupons Grid */}
      {filteredCoupons.length > 0 ? (
        <CouponsGrid>
          {filteredCoupons.map((coupon) => (
            <CouponCard
              key={coupon.id}
              expired={coupon.status === "expired"}
              used={coupon.status === "used"}
            >
              <CouponHeader
                expired={coupon.status === "expired"}
                used={coupon.status === "used"}
              >
                <CouponTitle>{coupon.title}</CouponTitle>
                <CouponValue>{coupon.value}</CouponValue>
              </CouponHeader>

              <CouponContent>
                <CouponDescription>{coupon.description}</CouponDescription>

                <CouponDetails>
                  <DetailItem>
                    <div className="label">발급일</div>
                    <div className="value">{coupon.issuedDate}</div>
                  </DetailItem>
                  <DetailItem>
                    <div className="label">만료일</div>
                    <div className="value">{coupon.expiryDate}</div>
                  </DetailItem>
                </CouponDetails>

                <CouponStatus
                  expired={coupon.status === "expired"}
                  used={coupon.status === "used"}
                >
                  {getStatusText(coupon.status)}
                </CouponStatus>

                {coupon.status === "available" && (
                  <>
                    <QRCode>📱</QRCode>
                    <p
                      style={{
                        textAlign: "center",
                        fontSize: "0.9rem",
                        color: "#7f8c8d",
                      }}
                    >
                      QR 코드를 스캔하여 쿠폰을 사용하세요
                    </p>
                  </>
                )}

                <UseButton
                  expired={coupon.status === "expired"}
                  used={coupon.status === "used"}
                  onClick={() => handleUseCoupon(coupon.id)}
                  disabled={
                    coupon.status === "expired" || coupon.status === "used"
                  }
                >
                  {coupon.status === "available" && "쿠폰 사용하기"}
                  {coupon.status === "used" && "사용 완료"}
                  {coupon.status === "expired" && "만료됨"}
                </UseButton>
              </CouponContent>
            </CouponCard>
          ))}
        </CouponsGrid>
      ) : (
        <EmptyState>
          <div className="icon">🎁</div>
          <h3>쿠폰이 없습니다</h3>
          <p>스탬프를 더 모아서 쿠폰을 받아보세요!</p>
        </EmptyState>
      )}
    </PageContainer>
  );
};

export default CouponPage;
