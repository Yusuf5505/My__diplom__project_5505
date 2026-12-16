import { useState } from 'react';
import './DeepeningWhen.css';
import Modal from './Main/Modal/Modal'; 
import img from './pi.jpg.jpg'; 

function DeepeningWhen() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section className="deep-when-section">
            <div className="wrap deep-when-container">
                <div className="deep-when-image">
                    <img src={img} alt="Углубление колодца" />
                </div>
                <div className="deep-when-content">
                    <h2>КОГДА ТРЕБУЕТСЯ УГЛУБЛЕНИЕ<br/>КОЛОДЦА</h2>
                    <p className="deep-when-desc">
                        Услуга применяется в случаях падения уровня воды, снижения дебита, нарушения целостности дна или смещения водоносного горизонта. Основанием для работ служат конкретные технические показатели, установленные в ходе осмотра колодца или анализа потребления.
                    </p>
                    <ul className="deep-when-list">
                        <li><span className="deep-check">✓</span> Уровень воды в шахте опускается ниже 0,8 м</li>
                        <li><span className="deep-check">✓</span> Суточный приток снижается до 80–100 литров</li>
                        <li><span className="deep-check">✓</span> Зеркало воды расположено глубже 4 метров</li>
                        <li><span className="deep-check">✓</span> Донный фильтр не задерживает песок</li>
                        <li><span className="deep-check">✓</span> Колодец пересыхает в летний период</li>
                        <li><span className="deep-check">✓</span> Вода наполняется за сутки не более чем на 10 см</li>
                        <li><span className="deep-check">✓</span> Насос отключается из-за недостатка подачи</li>
                        <li><span className="deep-check">✓</span> Пробное бурение показывает водоносный слой ниже текущего дна</li>
                    </ul>
                    <button className="deep-when-btn" onClick={() => setIsModalOpen(true)}>
                        Заказать консультацию
                    </button>
                </div>
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </section>
    );
}

export default DeepeningWhen;