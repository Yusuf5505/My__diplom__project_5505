import { useState } from 'react';
import './Footer.css';
import logo from './free-h2o-icon-Kz1QSE7klgI6.webp'; 
import telegram from './icons8-телеграм-48.png';
import whatsapp from './Whatsapp_37229.png';
import Modal from '../Main/Modal/Modal';

function Footer() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <footer className="footer">
            <div className="wrap footer-container">
                
                <div className="footer-col">
                    <div className="footer-logo">
                        <img src={logo} alt="EkoKolodec" className="logo-img" />
                        <div className="logo-text">
                            <span className="text-blue">Eko</span>Kolodec
                        </div>
                    </div>
                    <p className="footer-text">
                        «EkoKolodec» — водоснабжение, септики и колодцы — с гарантией и договором.
                    </p>
                    <button className="footer-btn" onClick={() => setIsModalOpen(true)}>
                        Рассчитать стоимость
                    </button>
                </div>

                <div className="footer-col">
                    <h3>Услуги</h3>
                    <ul className="footer-links">
                        <li><a href="#" className="footer-link">Копка колодцев</a></li>
                        <li><a href="#" className="footer-link">Бурение колодцев</a></li>
                        <li><a href="#" className="footer-link">Углубление колодца</a></li>
                        <li><a href="#" className="footer-link">Чистка колодцев</a></li>
                        <li><a href="#" className="footer-link">Водоснабжение в частном доме</a></li>
                        <li><a href="#" className="footer-link">Септик из бетонных колец</a></li>
                        <li><a href="#" className="footer-link">Дренаж участка</a></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h3>О нас</h3>
                    <ul className="footer-links">
                        <li><a href="#" className="footer-link">О компании</a></li>
                        <li><a href="#" className="footer-link">Ответы на вопросы</a></li>
                        <li><a href="#" className="footer-link">Отзывы</a></li>
                        <li><a href="#" className="footer-link">Карта городов</a></li>
                        <li><a href="#" className="footer-link">Контакты</a></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h3>Контакты</h3>
                    <a href="tel:+79023454005" className="footer-link">+7 (902) 345-40-05</a>
                    <a href="tel:+79685839052" className="footer-link">+7 (968) 583-90-52</a>
                    <a href="mailto:info@ekokolodec.ru" className="footer-link">info@ekokolodec.ru</a>
                    
                    <p className="footer-text">
                        Мы работаем:<br/>
                        в Московской области и Москве<br/>
                        Пн-Вс: 8:00–20:00
                    </p>

                    <div className="socials">
                        <a href="#" className="social-icon">
                            <img src={telegram} alt="Telegram" />
                        </a>
                        <a href="#" className="social-icon">
                            <img src={whatsapp} alt="WhatsApp" />
                        </a>
                    </div>
                </div>

            </div>

            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
            />
        </footer>
    );
}

export default Footer;