import { useState } from 'react';
import { Link } from 'react-router-dom';
import './DrillingPage.css';
import img from './maxresdefault.jpg';
import leaf from './icons8-лист-48.png';
import drop from './icons8-капля-48.png';
import watsapp from '../Main/Whatsapp_37229.png'; 
import telegramm from '../Main/icons8-телеграм-48.png'; 
import Modal from '../Main/Modal/Modal'; 

// ИМПОРТЫ БЛОКОВ СТРАНИЦЫ БУРЕНИЯ
import DrillingAdvantages from './DrillingAdvantages'; 
import DrillingPrices from './DrillingPrices'; 
import drillingImg from './maxresdefault.jpg'; 

// ИМПОРТЫ ДОПОЛНИТЕЛЬНЫХ БЛОКОВ С ГЛАВНОЙ
import Contacts from '../Main/Component/Contacts/Contacts';
import Stages from '../Main/Component/Stages/Stages';
import WorkSteps from '../Main/Component/WorkSteps/WorkSteps';
import Reviews from '../Main/Component/Reviews/Reviews';
import WorkAreas from '../Main/Component/WorkAreas/WorkAreas';
import ContactInfo from '../Main/Component/ContactInfo/ContactInfo';

function DrillingPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="drilling-page">
            {/* --- ГЛАВНЫЙ ЭКРАН --- */}
            <main className="drilling-hero" style={{ backgroundImage: `url(${img})` }}>
                <div className="drilling-overlay"></div>
                
                <div className="wrap drilling-content">
                    <h1>БУРЕНИЕ КОЛОДЦЕВ НА ВОДУ ПОД<br/>КЛЮЧ В МОСКОВСКОЙ ОБЛАСТИ И МОСКВЕ</h1>
                    
                    <p>
                        Бурим колодцы для питьевой и технической воды — вручную или с техникой, с подбором глубины и полным обустройством. Работаем в Московской области без посредников. Предоставляем услуги бурения колодцев машиной, включая машинное бурение, а также установку колодезного домика при необходимости.
                    </p>
                    
                    <p className="drilling-price">Цена: от 6000 руб.</p>

                    <div className="drilling-messengers">
                        <a href="#" className="drilling-icon-link">
                            <img src={watsapp} alt="WhatsApp" />
                        </a>
                        <a href="#" className="drilling-icon-link">
                            <img src={telegramm} alt="Telegram" />
                        </a>
                    </div>

                    <div className="drilling-buttons">
                        <Link to="/services" className="drill-btn-light">ПОСМОТРЕТЬ ЦЕНЫ</Link>
                        <button className="drill-btn-dark" onClick={() => setIsModalOpen(true)}>ЗАЯВКА НА РАСЧЕТ</button>
                    </div>
                </div>

                <div className="wrap drilling-features-container">
                    <div className="drilling-features-box">
                        <div className="drilling-feature-item">
                            <img src={drop} alt="Капля" />
                            <span>Чистая вода</span>
                        </div>
                        <div className="drilling-feature-item">
                            <img src={leaf} alt="Лист" />
                            <span>Экологично</span>
                        </div>
                        <div className="drilling-feature-item">
                            <img src={drop} alt="Капля" />
                            <span>Гарантия</span>
                        </div>
                    </div>
                </div>
            </main>

            {/* --- БЛОК С ТЕКСТОМ И ФОТО О БУРЕНИИ --- */}
            <section className="drilling-about-section">
                <div className="wrap drilling-about-container">
                    <div className="drilling-about-image">
                        <img src={drillingImg} alt="Бурение колодцев" />
                    </div>
                    <div className="drilling-about-content">
                        <h2>БУРЕНИЕ КОЛОДЦЕВ ДЛЯ ДОМА<br/>ИЛИ ДАЧИ В МОСКВЕ И<br/>БЛИЖАЙШИХ РАЙОНАХ</h2>
                        
                        <p>
                            Выполняем бурение колодца машинным способом с учётом особенностей участка: глубины залегания водоносного слоя, типа почвы, рельефа, сложного грунта. Используем механизированное бурение, ямо бур и другие буровые инструменты — в зависимости от условий.
                        </p>
                        
                        <p>
                            Все работы выполняем своей бригадой: от разведки с пробным бурением до установки колец. Колодец будет служить десятилетиями — без осадков, запахов и проблем с водой.
                        </p>
                        
                        <p>
                            Даем гарантию. Помогаем с выбором расположения, глубины, диаметра и крышки.
                        </p>

                        <div className="drilling-about-buttons">
                            <button className="drill-btn-light" onClick={() => setIsModalOpen(true)}>
                                Расчёт цены
                            </button>
                            <button className="drill-btn-dark" onClick={() => setIsModalOpen(true)}>
                                Заказать консультацию
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- БЛОКИ СТРАНИЦЫ БУРЕНИЯ --- */}
            <DrillingAdvantages />
            <DrillingPrices />

            {/* --- ИМПОРТИРОВАННЫЕ БЛОКИ С ГЛАВНОЙ (КАК ВЫ ПРОСИЛИ) --- */}
            <Contacts />
            <Stages />
            <WorkSteps />
            <Reviews />
            <WorkAreas />
            <ContactInfo />

            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
            />
        </div>
    );
}

export default DrillingPage;