import { useState } from 'react';
import { Link } from 'react-router-dom';
import './DrainagePage.css';
import img from './photo.jpg.jpg'; 

// Импорт иконок и компонентов
import leaf from '../DrillingPage/icons8-лист-48.png';
import drop from '../DrillingPage/icons8-капля-48.png';
import watsapp from '../Main/Whatsapp_37229.png'; 
import telegramm from '../Main/icons8-телеграм-48.png'; 
import Modal from '../Main/Modal/Modal'; 

// ИМПОРТ ТАБЛИЦЫ С ЦЕНАМИ
import DrainagePrices from './DrainagePrices'; 

import Contacts from '../Main/Component/Contacts/Contacts';
import Stages from '../Main/Component/Stages/Stages';
import WorkSteps from '../Main/Component/WorkSteps/WorkSteps';
import Reviews from '../Main/Component/Reviews/Reviews';
import WorkAreas from '../Main/Component/WorkAreas/WorkAreas';
import ContactInfo from '../Main/Component/ContactInfo/ContactInfo';

function DrainagePage() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="drainage-page">
            {/* --- ГЛАВНЫЙ ЭКРАН --- */}
            <main className="drainage-hero" style={{ backgroundImage: `url(${img})` }}>
                <div className="drainage-overlay"></div>
                
                <div className="wrap drainage-content">
                    <h1>ДРЕНАЖ УЧАСТКА В<br/>МОСКОВСКОЙ ОБЛАСТИ</h1>
                    
                    <p>
                        Отводим грунтовые и талые воды с участка. Защищаем фундамент дома, подвалы и растения от подтопления и сырости. Работаем под ключ с гарантией.
                    </p>

                    <div className="drainage-messengers">
                        <a href="#" className="drainage-icon-link"><img src={watsapp} alt="WhatsApp" /></a>
                        <a href="#" className="drainage-icon-link"><img src={telegramm} alt="Telegram" /></a>
                    </div>

                    <div className="drainage-buttons">
                        <Link to="/services" className="drainage-btn-light">ПОСМОТРЕТЬ ЦЕНЫ</Link>
                        <button className="drainage-btn-dark" onClick={() => setIsModalOpen(true)}>ЗАЯВКА НА РАСЧЕТ</button>
                    </div>
                </div>

                {/* Плашка с преимуществами внизу */}
                <div className="wrap drainage-features-container">
                    <div className="drainage-features-box">
                        <div className="drainage-feature-item">
                            <img src={drop} alt="Иконка" />
                            <span>Защита фундамента и подвала от воды</span>
                        </div>
                        <div className="drainage-feature-item">
                            <img src={leaf} alt="Иконка" />
                            <span>Осушение участка и газона</span>
                        </div>
                        <div className="drainage-feature-item">
                            <img src={drop} alt="Иконка" />
                            <span>Отвод талых и грунтовых вод</span>
                        </div>
                    </div>
                </div>
            </main>

            {/* --- БЛОК С ОПИСАНИЕМ --- */}
            <section className="drainage-about-section">
                <div className="wrap drainage-about-container">
                    <div className="drainage-about-content">
                        <h2>ЗАЧЕМ НУЖЕН ДРЕНАЖ НА УЧАСТКЕ?</h2>
                        
                        <p>
                            Если весной ваш участок превращается в болото, а в подвале дома стоит вода — вам необходим дренаж. Избыток влаги разрушает фундамент, губит корневую систему растений и делает невозможным использование газона.
                        </p>
                        <p>
                            Мы проектируем и монтируем системы дренажа (кольцевой, пристенный, пластовый) с учетом рельефа и типа грунта. Используем качественные трубы, геотекстиль и щебень. Вода будет отведена в специальный коллектор или дренажный колодец.
                        </p>
                        <p>
                            Правильно сделанный дренаж продлевает срок службы дома на десятилетия и делает ваш участок сухим и комфортным в любую погоду.
                        </p>

                        <div className="drainage-about-buttons">
                            <button className="drainage-btn-dark" onClick={() => setIsModalOpen(true)}>
                                Заказать консультацию
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- ВСТАВЛЯЕМ ТАБЛИЦУ С ЦЕНАМИ --- */}
            <DrainagePrices />

            {/* --- ИМПОРТИРОВАННЫЕ БЛОКИ С ГЛАВНОЙ --- */}
            <Contacts />
            <Stages />
            <WorkSteps />
            <Reviews />
            <WorkAreas />
            <ContactInfo />

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}

export default DrainagePage;