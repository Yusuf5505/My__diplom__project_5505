import './WorkSteps.css'; // Убрали лишнюю точку

function WorkSteps() {

    const steps = [
        {
            num: '01',
            title: 'Заявка и консультация',
            text: 'Оставляете заявку на сайте или звоните — консультируем, уточняем детали.'
        },
        {
            num: '02',
            title: 'Выезд на участок',
            text: 'Выезжаем по области, смотрим место, оцениваем почву и глубину.'
        },
        {
            num: '03',
            title: 'Устройство и монтаж',
            text: 'Используем подходящий способ в зависимости от грунта, ставим кольца, герметизируем, проверяем уровень воды.'
        },
        {
            num: '04',
            title: 'Обустройство',
            text: 'Устанавливаем домик, проводим отмостку и подключаем необходимое оборудование.'
        },
        {
            num: '05',
            title: 'Сдача объекта',
            text: 'Проверяем работу системы, убираем мусор и передаем готовый колодец вам.'
        }
    ];

    return (
        <section className="work-steps-section">
            <div className="wrap">
                {/* Сетка с шагами */}
                <div className="steps-container">
                    {steps.map((step, index) => (
                        <div className={index % 2 !== 0 ? "step-wrapper down" : "step-wrapper"} key={index}>
                            <div className="step-badge">Шаг {index + 1}</div>
                            <div className="step-card">
                                <div className="step-num">{step.num}</div>
                                <h3 className="step-card-title">{step.title}</h3>
                                <p className="step-card-text">{step.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Блок "Остались вопросы" ВЫНЕСЕН ИЗ СЕТКИ ВНИЗ */}
            <div className="bottom-question-section">
                <div className="wrap">
                    <div className="question-card">
                        <div className="question-text">
                            <h2>ОСТАЛИСЬ ВОПРОСЫ?</h2>
                            <p>Позвоните нам — проконсультируем, подскажем и поможем с выбором оптимального решения.</p>
                        </div>

                        <a href="tel:+79685839052" className="question-btn">
                            +7 (968) 583-90-52
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default WorkSteps;