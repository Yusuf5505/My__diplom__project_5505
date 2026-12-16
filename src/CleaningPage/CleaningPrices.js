import './CleaningPrices.css';

function CleaningPrices() {
    // Данные для таблицы
    const pricesData = [
        { service: 'Стандартная чистка колодца', includes: 'Откачка воды, удаление ила, мойка стен, дезинфекция', price: 'от 4500 ₽' },
        { service: 'Чистка на плывуне', includes: 'Укрепление колец, откачка, фильтр, дезинфекция', price: 'от 6500 ₽' },
        { service: 'Чистка с углублением', includes: 'Добавление колец, герметизация, чистка и дезинфекция', price: 'от 8500 ₽' },
        { service: 'Полная диагностика и чистка', includes: 'Осмотр, анализ, чистка, фильтр, рекомендации', price: 'от 7500 ₽' },
        { service: 'Дезинфекция колодца', includes: 'Обработка раствором или марганцем, промывка', price: 'от 1500 ₽' },
        { service: 'Установка донного фильтра', includes: 'Фильтр из гальки или щита, укладка', price: 'от 2500 ₽' }
    ];

    return (
        <section className="cleaning-prices-section">
            <div className="wrap">
                <h2 className="cleaning-prices-title">ЦЕНА НА ЧИСТКУ КОЛОДЦА В МОСКОВСКОЙ ОБЛАСТИ</h2>

                <div className="cleaning-table-wrapper">
                    <table className="cleaning-price-table">
                        <thead>
                            <tr>
                                <th>УСЛУГА</th>
                                <th>ЧТО ВХОДИТ</th>
                                <th>ЦЕНА ОТ</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pricesData.map((item, index) => (
                                <tr key={index}>
                                    <td className="td-service">{item.service}</td>
                                    <td className="td-includes">{item.includes}</td>
                                    <td className="td-price">{item.price}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p className="cleaning-prices-note">
                    Итоговая стоимость зависит от глубины, степени загрязнения и наличия плывуна!
                </p>
            </div>
        </section>
    );
}

export default CleaningPrices;