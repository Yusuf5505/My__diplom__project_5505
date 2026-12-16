import './CleaningServices.css';

function CleaningServices() {
    // Массив с текстами карточек
    const servicesList = [
        'Осмотр и диагностика: анализ глубины, плывуна, состояния колец',
        'Очистка дна и стен: ил, мусор, налёт, мойка высокого давления',
        'Герметизация и скобирование: надежные герметики и пластины',
        'Дезинфекция: марганцовка или специализированные растворы'
    ];

    return (
        <section className="cleaning-services-section">
            <div className="wrap">
                {/* Шапка с заголовком и текстом */}
                <div className="cleaning-services-header">
                    <h2>НАШИ УСЛУГИ ПО ЧИСТКЕ КОЛОДЦЕВ</h2>
                    <p>Все работы под ключ – от диагностики до сдачи под качество.</p>
                </div>

                {/* Сетка с карточками */}
                <div className="cleaning-services-grid">
                    {servicesList.map((text, index) => (
                        <div className="cleaning-service-card" key={index}>
                            {text}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default CleaningServices;