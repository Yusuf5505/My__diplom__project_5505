import { useState } from 'react';
import { Link } from 'react-router-dom';
import './DeepeningPage.css'; 
import img from './_11.jpg'; 

// Импорты картинок и модалки
import leaf from './DrillingPage/icons8-лист-48.png';
import drop from './DrillingPage/icons8-капля-48.png';
import watsapp from './Main/Whatsapp_37229.png'; 
import telegramm from './Main/icons8-телеграм-48.png'; 
import Modal from './Main/Modal/Modal'; 
import DeepeningWhen from './DeepeningWhen'; 
import Contacts from './Main/Component/Contacts/Contacts';
import Stages from './Main/Component/Stages/Stages';
import WorkSteps from './Main/Component/WorkSteps/WorkSteps';
import Reviews from './Main/Component/Reviews/Reviews';
import WorkAreas from './Main/Component/WorkAreas/WorkAreas';
import ContactInfo from './Main/Component/ContactInfo/ContactInfo';

function DeepeningPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Данные для таблицы цен
    const pricesData = [
        { service: 'Углубление на 1 кольцо', includes: 'Выемка грунта, установка кольца, герметизация', price: 'от 7000 ₽' },
        { service: 'Углубление на 2 кольца', includes: 'Выемка грунта, 2 кольца, герметизация, донный фильтр', price: 'от 13000 ₽' },
        { service: 'Комплексная реставрация', includes: 'Чистка, углубление, ремонт швов, дезинфекция', price: 'по запросу' }
    ];

    return (
        <div className="deepening-page">
            <main className="deepening-hero" style={{ backgroundImage: `url(${img})` }}>
                <div className="deepening-overlay"></div>
                <div className="wrap deepening-content">
                    <h1>УГЛУБЛЕНИЕ КОЛОДЦЕВ В<br/>МОСКОВСКОЙ ОБЛАСТИ И МОСКВЕ<br/>ПОД КЛЮЧ</h1>
                    <p>Не хватает воды в колодце? Проведём реставрацию с добавлением колец — безопасно, с гарантией и чистой водой на выходе. Выезжаем на участок в Московской области, оцениваем состояние шахты, подбираем метод — и углубляем быстро, надёжно и с результатом.</p>
                    <div className="deepening-messengers">
                        <a href="#" className="deepening-icon-link"><img src={watsapp} alt="WhatsApp" /></a>
                        <a href="#" className="deepening-icon-link"><img src={telegramm} alt="Telegram" /></a>
                    </div>
                    <div className="deepening-buttons">
                        <Link to="/services" className="deep-btn-light">ПОСМОТРЕТЬ ЦЕНЫ</Link>
                        <button className="deep-btn-dark" onClick={() => setIsModalOpen(true)}>ЗАЯВКА НА РАСЧЕТ</button>
                    </div>
                </div>
                <div className="wrap deepening-features-container">
                    <div className="deepening-features-box">
                        <div className="deepening-feature-item"><img src={drop} alt="Иконка" /><span>Восстановление уровня воды</span></div>
                        <div className="deepening-feature-item"><img src={leaf} alt="Иконка" /><span>Безопасное расширение шахты</span></div>
                        <div className="deepening-feature-item"><img src={drop} alt="Иконка" /><span>Гарантия на все работы</span></div>
                    </div>
                </div>
            </main>
    <DeepeningWhen />
            <section className="deepening-prices-section">
                <div className="wrap">
                    <h2 className="deepening-prices-title">ЦЕНЫ НА УГЛУБЛЕНИЕ КОЛОДЦА</h2>
                    <div className="deepening-table-wrapper">
                        <table className="deepening-price-table">
                            <thead>
                                <tr><th>УСЛУГА</th><th>ЧТО ВХОДИТ</th><th>ЦЕНА</th></tr>
                            </thead>
                            <tbody>
                                {pricesData.map((item, index) => (
                                    <tr key={index}>
                                        <td className="td-service">{item.service}</td>
                                        <td className="td-includes">{item.includes}</td>
                                        <td className="td-price">{item.price}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        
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

export default DeepeningPage;