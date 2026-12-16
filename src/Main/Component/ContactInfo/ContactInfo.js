import { useState } from 'react'; // 1. Добавили хук
import './ContactInfo.css';
import phone from './phone-handset_icon-icons.com_48252.png';
import email from './letter_icon-icons.com_67753.svg';
import telegramm from './icons8-телеграм-48.png';
import location from './location_pin_place_map_address_placeholder_icon_149107.svg';
import question from './faq_chat_questions_messages_message_icon_147463.svg';
import weil from './kolodtsy-7.jpg';
import watsapp from './Whatsapp_37229.png';
import Modal from '../../Modal/Modal'; // 2. Импортировали модальное окно (проверьте путь!)

function ContactInfo() {
    // 3. Создали состояние для открытия/закрытия
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section className="contact-info-section">
            <div className="wrap">
                <div className="contact-info-header">
                    <h2>СВЯЖИТЕСЬ С НАМИ</h2>
                    {/* 4. Добавили onClick */}
                    <button className="contact-info-btn" onClick={() => setIsModalOpen(true)}>
                        Написать нам
                    </button>
                </div>

                <div className="contact-info-grid">
                    
                    <div className="contact-info-card">
                        <div className="ci-icon-box">
                            <img src={phone} alt="Телефон" />
                        </div>
                        <h3>Телефон</h3>
                        <a href="tel:+79023454005" className="ci-link">+7 (902) 345-40-05</a>
                        <a href="tel:+79685839052" className="ci-link">+7 (968) 583-90-52</a>
                    </div>

                    <div className="contact-info-card">
                        <div className="ci-icon-box">
                            <img src={email} alt="Почта" />
                        </div>
                        <h3>Почта</h3>
                        <a href="mailto:info@ekokolodec.ru" className="ci-link">info@ekokolodec.ru</a>
                    </div>

                    <div className="contact-info-card messengers-card">
                        <a href="#" className="ci-messenger">
                            <div className="ci-icon-box small">
                                <img src={watsapp} alt="WhatsApp" />
                            </div>
                            <span>WhatsApp</span>
                        </a>
                        <a href="#" className="ci-messenger">
                            <div className="ci-icon-box small">
                                <img src={telegramm} alt="Telegram" />
                            </div>
                            <span>Telegram</span>
                        </a>
                    </div>

                    <div className="contact-info-card">
                        <div className="ci-icon-box">
                            <img src={location} alt="Адрес" />
                        </div>
                        <h3>Адрес</h3>
                        <p className="ci-text">Московская область и Москва</p>
                        <p className="ci-text">Пн-Вс: 08:00-20:00</p>
                    </div>

                    <div className="contact-info-card">
                        <div className="ci-icon-box">
                            <img src={question} alt="Вопросы" />
                        </div>
                        <h3>Остались вопросы?</h3>
                        <p className="ci-text">Свяжитесь с нами удобным способом или заполните форму ниже — мы ответим в течение дня.</p>
                    </div>

                    <div className="contact-info-image">
                        <img src={weil} alt="Наши работы" />
                        <div className="ci-image-overlay">
                            <span>8 лет с вами</span>
                            <strong>1000+ КЛИЕНТОВ</strong>
                        </div>
                    </div>

                </div>
            </div>

            
            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
            />
        </section>
    );
}

export default ContactInfo;