import { useState } from 'react';
import { Link } from 'react-router-dom';
import './WaterSupplyPage.css';

import img from './photo.jpg'; 
import imgAbout from './photo1.jpg'; 

import leaf from '../DrillingPage/icons8-лист-48.png';
import drop from '../DrillingPage/icons8-капля-48.png';
import watsapp from '../Main/Whatsapp_37229.png'; 
import telegramm from '../Main/icons8-телеграм-48.png'; 
import Modal from '../Main/Modal/Modal'; 

// ИМПОРТ НОВОГО БЛОКА "ЧТО ВХОДИТ В МОНТАЖ"
import WaterSupplyIncludes from './WaterSupplyIncludes'; 

import Contacts from '../Main/Component/Contacts/Contacts';
import Stages from '../Main/Component/Stages/Stages';
import WorkSteps from '../Main/Component/WorkSteps/WorkSteps';
import Reviews from '../Main/Component/Reviews/Reviews';
import WorkAreas from '../Main/Component/WorkAreas/WorkAreas';
import ContactInfo from '../Main/Component/ContactInfo/ContactInfo';

function WaterSupplyPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="water-page">
            {/* --- ГЛАВНЫЙ ЭКРАН --- */}
            <main className="water-hero" style={{ backgroundImage: `url(${img})` }}>
                <div className="water-overlay"></div>
                
                <div className="wrap water-content">
                    <h1>ВОДОСНАБЖЕНИЕ ИЗ КОЛОДЦА В<br/>МОСКОВСКОЙ ОБЛАСТИ И МОСКВЕ</h1>
                    
                    <p>
                        Подключаем воду из колодца или скважины в Московской области — с насосами, фильтрами, разводкой по дому. Работаем под ключ, с учётом давления, объёма и особенностей участка.
                    </p>

                    <div className="water-messengers">
                        <a href="#" className="water-icon-link"><img src={watsapp} alt="WhatsApp" /></a>
                        <a href="#" className="water-icon-link"><img src={telegramm} alt="Telegram" /></a>
                    </div>

                    <div className="water-buttons">
                        <Link to="/services" className="water-btn-light">ПОСМОТРЕТЬ ЦЕНЫ</Link>
                        <button className="water-btn-dark" onClick={() => setIsModalOpen(true)}>ЗАЯВКА НА РАСЧЕТ</button>
                    </div>
                </div>

                {/* Плашка с 4 преимуществами внизу */}
                <div className="wrap water-features-container">
                    <div className="water-features-box">
                        <div className="water-feature-item">
                            <img src={drop} alt="Иконка" />
                            <span>Индивидуальный подбор насосного оборудования</span>
                        </div>
                        <div className="water-feature-item">
                            <img src={leaf} alt="Иконка" />
                            <span>Утепление трассы и ввод под фундамент</span>
                        </div>
                        <div className="water-feature-item">
                            <img src={drop} alt="Иконка" />
                            <span>Установка фильтров и автоматики</span>
                        </div>
                        <div className="water-feature-item">
                            <img src={leaf} alt="Иконка" />
                            <span>Подключение воды из колодца или скважины</span>
                        </div>
                    </div>
                </div>
            </main>

            {/* --- БЛОК С ФОТО И ТЕКСТОМ --- */}
            <section className="water-about-section">
                <div className="wrap water-about-container">
                    <div className="water-about-image">
                        <img src={imgAbout} alt="Автономное водоснабжение" />
                    </div>
                    <div className="water-about-content">
                        <h2>АВТОНОМНОЕ ВОДОСНАБЖЕНИЕ ДЛЯ ДОМА, ДАЧИ И УЧАСТКА</h2>
                        
                        <p>
                            Организуем надёжную систему водоснабжения: из колодца или скважины — с насосом, фильтрами, гидроаккумулятором и разводкой по дому.
                        </p>
                        <p>
                            Учитываем каждый параметр: уровень воды, глубину источника, объёмы потребления. Всё подбирается индивидуально — чтобы вода была стабильной, чистой и всегда под рукой.
                        </p>
                        <p>
                            Работаем под ключ: от подбора оборудования до подключения к сантехнике внутри дома. Утепляем трассу, выводим трубу под фундамент, устанавливаем автоматику и защиту от сухого хода. Всё с гарантией и официальным договором.
                        </p>

                        <div className="water-about-buttons">
                            <button className="water-btn-light" onClick={() => setIsModalOpen(true)}>
                                Расчёт цены
                            </button>
                            <button className="water-btn-dark" onClick={() => setIsModalOpen(true)}>
                                Заказать консультацию
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* <WaterSupplyIncludes /> */}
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

export default WaterSupplyPage;