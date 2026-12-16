import './App.css';
import { Routes, Route } from 'react-router-dom';
import Header from './Header/Header';
import Nav from './Nav/Nav';
import Main from './Main/Main';
import Footer from './Footer/Footer';
import DrainagePage from './DrainagePage/DrainagePage';
import About from './About';
import ServicesPage from './ServicesPage';
import ContactsPage from './ContactsPage';
import ReviewsPage from './ReviewsPage';
import DrillingPage from './DrillingPage/DrillingPage';
import CleaningPage from './CleaningPage/CleaningPage';
import CityMapPage from './CityMapPage'; 
import DeepeningPage from './DeepeningPage';
import WaterSupplyPage from './WaterSupplyPage/WaterSupplyPage'; 
import SepticTank from './SepticTank/SepticTank';

function App() {
  return (
    <>
      <Header />
      <Nav />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/drilling" element={<DrillingPage />} />
        <Route path="/services/cleaning" element={<CleaningPage />} />
        <Route path="/services/deepening" element={<DeepeningPage />} />
        
        {/* ВОТ ЗДЕСЬ ДОБАВЛЕН МАРШРУТ ДЛЯ ДРЕНАЖА */}
        <Route path="/drainage" element={<DrainagePage />} />
        
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/city-map" element={<CityMapPage />} />
        <Route path="/water" element={<WaterSupplyPage />} />
        <Route path="/septic" element={<SepticTank />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;