import { useState } from 'react';
import './WaterSupplyIncludes.css';
import Modal from '../Main/Modal/Modal'; 
import img from './p.jpg'; 

function WaterSupplyIncludes() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const listItems = [
        'прокладка трубы от колодца/скважины до дома',
        'монтаж гидробака, автоматики, защиты от сухого хода',
        'разводка по дому (поэтапно или сразу)',
        'установка насоса (погружного или поверхностного)',
        'фильтры (механические, угольные, обезжелезивание — по необходимости)',
        'утепление трассы, ввод под фундамент'
    ];

    return (
        <section className="water-includes-section">
            <div className="wrap water-includes-container">
                
                {/* Левая колонка с фото */}
                <div className="water-includes-image">
                    <img src={img} alt="Монтаж водоснабжения" />
                </div>

                {/* Правая колонка с текстом */}
                <div className="water-includes-content">
                    <h2>ЧТО ВХОДИТ В МОНТАЖ<br/>ВОДОСНАБЖЕНИЯ:</h2>
                    
                    <ul className="water-includes-list">
                        {listItems.map((item, index) => (
                            <li key={index}>
                                <span className="water-check">✓</span> 
                                {item}
                            </li>
                        ))}
                    </ul>

                    <p className="water-includes-note">
                        Работы проводятся своей бригадой, без посредников. Мы всё согласуем, заключаем договор и выдаём гарантию.
                    </p>

                    <button className="water-includes-btn" onClick={() => setIsModalOpen(true)}>
                        Заказать консультацию
                    </button>
                </div>

            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </section>
    );
}

export default WaterSupplyIncludes;