import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import styled from "styled-components";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import PlaceListPage from "./pages/PlaceListPage";
import PlaceDetailPage from "./pages/PlaceDetailPage";
import StampBookPage from "./pages/StampBookPage";
import CouponPage from "./pages/CouponPage";
import MyPage from "./pages/MyPage";
import ReviewPage from "./pages/ReviewPage";
import "./App.css";

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
`;

function App() {
  return (
    <Router>
      <AppContainer>
        <Header />
        <MainContent>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/places" element={<PlaceListPage />} />
            <Route path="/places/:id" element={<PlaceDetailPage />} />
            <Route path="/stampbook" element={<StampBookPage />} />
            <Route path="/coupons" element={<CouponPage />} />
            <Route path="/mypage" element={<MyPage />} />
            <Route path="/reviews" element={<ReviewPage />} />
          </Routes>
        </MainContent>
        <Footer />
      </AppContainer>
    </Router>
  );
}

export default App;
