import { useState } from 'react';
import './Contacts.css';
import Modal from '../../Modal/Modal';
import telegram from './icons8-телеграм-48.png';
import Whatsapp from './Whatsapp_37229.png';

function Contacts() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section className="contacts-section">
            <div className="wrap contacts-container">
                
                <h2 className="contacts-title">ХОТИТЕ ОБСУДИТЬ ВАШ ПРОЕКТ?</h2>
                <p className="contacts-desc">
                    Мы поможем подобрать оптимальное решение под ваш участок и бюджет. Оставьте заявку, и мы свяжемся с вами в ближайшее время.
                </p>

                <div className="contacts-links">
                    <a href="tel:+79023454005" className="contact-item">
                        +7 (902) 345-40-05
                    </a>
                    <a href="tel:+79685839052" className="contact-item">
                        +7 (968) 583-90-52
                    </a>
                    
                  
                    <a href="#" className="contact-item">
                        <img src={telegram} alt="Telegram" className="contact-icon" />
                        Telegram
                    </a>
                    <a href="#" className="contact-item">
                        <img src={Whatsapp} alt="WhatsApp" className="contact-icon" />
                        WhatsApp
                    </a>
                </div>

                <button className="contacts-main-btn" onClick={() => setIsModalOpen(true)}>
                    Оставить заявку
                </button>

            </div>

            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
            />
        </section>
    );
}

export default Contacts;