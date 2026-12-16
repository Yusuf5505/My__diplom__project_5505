import { useState } from 'react';
import { Link } from 'react-router-dom';
import './SepticTank.css';
import img from './image.jpg.jpeg'; 

// ИМПОРТ НОВОГО КОМПОНЕНТА
import SepticDesign from './SepticDesign'; 

import leaf from '../DrillingPage/icons8-лист-48.png';
import drop from '../DrillingPage/icons8-капля-48.png';
import watsapp from '../Main/Whatsapp_37229.png'; 
import telegramm from '../Main/icons8-телеграм-48.png'; 
import Modal from '../Main/Modal/Modal'; 

import Contacts from '../Main/Component/Contacts/Contacts';
import Stages from '../Main/Component/Stages/Stages';
import WorkSteps from '../Main/Component/WorkSteps/WorkSteps';
import Reviews from '../Main/Component/Reviews/Reviews';
import WorkAreas from '../Main/Component/WorkAreas/WorkAreas';
import ContactInfo from '../Main/Component/ContactInfo/ContactInfo';

function SepticTank() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const featuresData = [
        { icon: drop, text: 'Гарантия на бетонные изделия' },
        { icon: leaf, text: 'Учет уровня грунтовых вод' },
        { icon: drop, text: 'Расчёт объёма под ваш дом' },
        { icon: leaf, text: 'Монтаж под ключ за 1-2 дня' }
    ];

    return (
        <div className="septic-page">
            {/* --- ГЛАВНЫЙ ЭКРАН --- */}
            <main className="septic-hero" style={{ backgroundImage: `url(${img})` }}>
                <div className="septic-overlay"></div>
                
                <div className="wrap septic-content">
                    <h1>СЕПТИК ИЗ БЕТОННЫХ КОЛЕЦ С<br/>УСТАНОВКОЙ В МОСКОВСКОЙ<br/>ОБЛАСТИ И МОСКВЕ</h1>
                    <p>Септик из колец в Московской области — за 1–2 дня, с гарантией и без запаха. Для дома, дачи и любого участка.</p>
                    <p className="septic-price">Цена от 6000 руб.</p>

                    <div className="septic-messengers">
                        <a href="#" className="septic-icon-link"><img src={watsapp} alt="WhatsApp" /></a>
                        <a href="#" className="septic-icon-link"><img src={telegramm} alt="Telegram" /></a>
                    </div>

                    <div className="septic-buttons">
                        <Link to="/services" className="septic-btn-light">ПОСМОТРЕТЬ ЦЕНЫ</Link>
                        <button className="septic-btn-dark" onClick={() => setIsModalOpen(true)}>ЗАЯВКА НА РАСЧЕТ</button>
                    </div>
                </div>

                <div className="wrap septic-features-container">
                    <div className="septic-features-box">
                        {featuresData.map((item, index) => (
                            <div className="septic-feature-item" key={index}>
                                <img src={item.icon} alt="Иконка" />
                                <span>{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* --- ВСТАВЛЯЕМ НАШ НОВЫЙ КОМПОНЕНТ --- */}
            <SepticDesign />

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

export default SepticTank;