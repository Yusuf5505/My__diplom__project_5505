import { useState } from 'react'; 
import './Advantages.css'; 
import doc from './3643772-archive-archives-document-folder-open_113445.svg';
import drop from './inkdropoutline_80689.svg';
import wrench from './4014665-fix-fixing-phone-repair-tool-wrench_112887.svg';
import truck from './truck_icon-icons.com_69284.svg'; 
import Modal from '../../Modal/Modal';

function Advantages() {
   
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section className="advantages-section">
            <div className="wrap adv-container">
                
                
                <div className="adv-grid">
                    <div className="adv-card">
                        <div className="adv-icon-box">
                            <img src={doc} alt="Документ" />
                        </div>
                        <div className="adv-text">
                            <h3>Копаем официально</h3>
                            <p>Прописываем объём, сроки, стоимость работ и условия</p>
                        </div>
                    </div>

                    <div className="adv-card">
                        <div className="adv-icon-box">
                            <img src={drop} alt="Капля" />
                        </div>
                        <div className="adv-text">
                            <h3>Все включено</h3>
                            <p>Оценка, рытье, доставка колец, герметизация и обустройство, включая колодезный домик и деревянный настил при необходимости</p>
                        </div>
                    </div>

                    <div className="adv-card">
                        <div className="adv-icon-box">
                            <img src={wrench} alt="Инструмент" />
                        </div>
                        <div className="adv-text">
                            <h3>Опытные строители</h3>
                            <p>Только профессиональные специалисты — без шабашников</p>
                        </div>
                    </div>

                    <div className="adv-card">
                        <div className="adv-icon-box">
                            <img src={truck} alt="Грузовик" />
                        </div>
                        <div className="adv-text">
                            <h3>Долгосрочность</h3>
                            <p>До 2-х лет на все работы и материалы</p>
                        </div>
                    </div>
                </div>

                {/* Правая часть */}
                <div className="adv-main-card">
                    <h2>НАДЁЖНОЕ УСТРОЙСТВО<br/>КОЛОДЦЕВ С ГАРАНТИЕЙ</h2>
                    <p>
                        Колодец — не просто яма с кольцами. Если всё сделать правильно, он будет стабильно давать питьевую воду много лет. Наша команда учитывает тип грунта, уровень воды и особенности участка. Вы получаете не просто выкопанный колодец, а полноценную систему водоснабжения, где основной упор на долговечность.
                    </p>
                   
                    <button className="adv-btn" onClick={() => setIsModalOpen(true)}>
                        Подробнее
                    </button>
                </div>

            </div>

            {/* 5. Вызвали модальное окно */}
            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
            />
        </section>
    );
}

export default Advantages;