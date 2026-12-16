import { useState } from 'react';
import './SepticDesign.css';
import Modal from '../Main/Modal/Modal'; 
import img from './3-1.jpg'; 

function SepticDesign() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section className="septic-design-section">
            <div className="wrap septic-design-container">
                
                <div className="septic-design-image">
                    <img src={img} alt="Проектирование септика" />
                </div>

                <div className="septic-design-content">
                    <h2>ПРОЕКТИРУЕМ СЕПТИК ПОД<br/>ВАШ УЧАСТОК</h2>
                    
                    <p>
                        Перед началом работ мы оцениваем глубину залегания грунтовых вод, тип почвы и рельеф. Это позволяет избежать ошибок и обеспечить долгий срок службы септика.
                    </p>

                    <div className="septic-design-buttons">
                        <button className="design-btn-light" onClick={() => setIsModalOpen(true)}>
                            Расчёт цены
                        </button>
                        <button className="design-btn-dark" onClick={() => setIsModalOpen(true)}>
                            Заказать консультацию
                        </button>
                    </div>
                </div>

            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </section>
    );
}

export default SepticDesign;