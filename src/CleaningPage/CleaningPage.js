import { useState } from 'react';
import { Link } from 'react-router-dom';
import './CleaningPage.css';
import img from './cleaning-bg.jpg.jpg'; 
import leaf from './icons8-лист-48.png';
import drop from './icons8-капля-48.png';
import watsapp from '../Main/Whatsapp_37229.png'; 
import telegramm from '../Main/icons8-телеграм-48.png'; 
import Modal from '../Main/Modal/Modal'; 
import img2 from './diploma.jpg';

// ИМПОРТЫ НОВЫХ КОМПОНЕНТОВ СТРАНИЦЫ ЧИСТКИ
import CleaningServices from './CleaningServices';
import CleaningPrices from './CleaningPrices'; // <--- ДОБАВЛЕН ИМПОРТ ЦЕН
import CleaningSigns from './CleaningSigns'; 

// ИМПОРТЫ ДОПОЛНИТЕЛЬНЫХ КОМПОНЕНТОВ С ГЛАВНОЙ
import MainNumber from '../Main/Component/MainNumber';
import Advantages from '../Main/Component/Advantages/Advantages';
import Contacts from '../Main/Component/Contacts/Contacts';
import Stages from '../Main/Component/Stages/Stages';
import WorkSteps from '../Main/Component/WorkSteps/WorkSteps';
import Reviews from '../Main/Component/Reviews/Reviews';
import WorkAreas from '../Main/Component/WorkAreas/WorkAreas';
import ContactInfo from '../Main/Component/ContactInfo/ContactInfo';

function CleaningPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="cleaning-page">
            {/* --- ГЛАВНЫЙ ЭКРАН --- */}
            <main className="cleaning-hero" style={{ backgroundImage: `url(${img})` }}>
                <div className="cleaning-overlay"></div>
                
                <div className="wrap cleaning-content">
                    <h1>ЧИСТКА КОЛОДЦА В МОСКОВСКОЙ<br/>ОБЛАСТИ И МОСКВЕ</h1>
                    
                    <p>
                        Удаление ила, дезинфекция, герметизация колодца в Московской области – вода снова станет кристально чистая.
                    </p>

                    <div className="cleaning-messengers">
                        <a href="#" className="cleaning-icon-link">
                            <img src={watsapp} alt="WhatsApp" />
                        </a>
                        <a href="#" className="cleaning-icon-link">
                            <img src={telegramm} alt="Telegram" />
                        </a>
                    </div>

                    <div className="cleaning-buttons">
                        <Link to="/services" className="clean-btn-light">ПОСМОТРЕТЬ ЦЕНЫ</Link>
                        <button className="clean-btn-dark" onClick={() => setIsModalOpen(true)}>ЗАЯВКА НА РАСЧЕТ</button>
                    </div>
                </div>

                <div className="wrap cleaning-features-container">
                    <div className="cleaning-features-box">
                        <div className="cleaning-feature-item">
                            <img src={drop} alt="Иконка" />
                            <span>Откачка воды и осмотр шахты</span>
                        </div>
                        <div className="cleaning-feature-item">
                            <img src={leaf} alt="Иконка" />
                            <span>Ручная и механическая очистка дна</span>
                        </div>
                        <div className="cleaning-feature-item">
                            <img src={drop} alt="Иконка" />
                            <span>Мойка стен и дезинфекция</span>
                        </div>
                        <div className="cleaning-feature-item">
                            <img src={leaf} alt="Иконка" />
                            <span>Герметизация швов и скобирование колец</span>
                        </div>
                    </div>
                </div>
            </main>

            {/* --- СЕКЦИЯ С ЭТАПАМИ --- */}
            <section className="cleaning-stages-section">
                <div className="wrap cleaning-stages-container">
                    <div className="cleaning-stages-image">
                        <img src={img2} alt="Этапы чистки колодца" />
                    </div>
                    <div className="cleaning-stages-content">
                        <h2>ЭТАПЫ ЧИСТКИ КОЛОДЦА ПОД КЛЮЧ</h2>
                        <p>
                            Мы выполняем полный комплекс работ: от первичной диагностики до сдачи готового, чистого и безопасного колодца. Каждый этап проводится аккуратно, с соблюдением норм и использованием проверенных материалов.
                        </p>
                        
                        <div className="cleaning-stages-list">
                            <div className="stage-item"><span className="check">✓</span> Диагностика состояния колодца и уровня воды</div>
                            <div className="stage-item"><span className="check">✓</span> Откачка и вывоз загрязнённой воды и ила</div>
                            <div className="stage-item"><span className="check">✓</span> Механическая и ручная чистка стенок и дна</div>
                            <div className="stage-item"><span className="check">✓</span> Ремонт швов, трещин, скобирование и укрепление колец</div>
                            <div className="stage-item"><span className="check">✓</span> Установка или замена донного фильтра</div>
                            <div className="stage-item"><span className="check">✓</span> Дезинфекция и обработка шахты безопасными средствами</div>
                            <div className="stage-item"><span className="check">✓</span> Монтаж крышки или домика для защиты от мусора</div>
                            <div className="stage-item"><span className="check">✓</span> Финальная проверка качества воды и сдача объекта</div>
                        </div>

                        <button className="clean-btn-dark stages-btn" onClick={() => setIsModalOpen(true)}>
                            Заказать консультацию
                        </button>
                    </div>
                </div>
            </section>

            {/* --- БЛОК С ПРИЗНАКАМИ (КОГДА НУЖНА ЧИСТКА) --- */}
            <CleaningSigns />

            {/* --- ИМПОРТИРОВАННЫЕ БЛОКИ С ГЛАВНОЙ --- */}
            <MainNumber />
            <Advantages />
            
            {/* УСЛУГИ ПО ЧИСТКЕ */}
            <CleaningServices />

        
            <CleaningPrices />
            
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

export default CleaningPage;