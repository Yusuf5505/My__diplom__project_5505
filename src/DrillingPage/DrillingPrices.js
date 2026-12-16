import './DrillingPrices.css';

function DrillingPrices() {
    // Данные для таблицы
    const pricesData = [
        { service: 'Бурение колодца под ключ', includes: 'Бурение, установка кольца, герметизация, дно, отмостка', price: 'от 6500 / кольцо' },
        { service: 'Установка 10 колец (глубина 10 м)', includes: 'Средний стандартный колодец', price: '≈ 65 000' },
        { service: 'Георазведка участка', includes: 'Определение глубины и точки бурения', price: 'бесплатно' },
        { service: 'Герметизация швов', includes: 'Смесь ЦПС + глина, предотвращение протечек', price: 'входит' },
        { service: 'Отмостка и дно колодца', includes: 'Глиняный замок или бетонная отмостка', price: 'входит' },
        { service: 'Крышка с люком (бетон/пластик)', includes: 'Установка сверху, защита от мусора и промерзания', price: 'от 3500' },
        { service: 'Подключение колодца в дом*', includes: 'Насос, труба, автоматика, ввод через стену', price: 'по запросу' },
        { service: 'Работа в труднодоступных местах', includes: 'Без подъезда техники, вручную', price: 'обсуждается' },
        { service: 'Бурение в зимний период', includes: 'Утеплённый вариант с прогревом зоны бурения', price: '+10–15%' }
    ];

    return (
        <section className="drill-prices-section">
            <div className="wrap">
                <h2 className="drill-prices-title">ЦЕНЫ НА БУРЕНИЕ КОЛОДЦЕВ В МОСКОВСКОЙ ОБЛАСТИ – ПРАЙС ЛИСТ</h2>

                <div className="drill-table-wrapper">
                    <table className="drill-price-table">
                        <thead>
                            <tr>
                                <th>УСЛУГА</th>
                                <th>ЧТО ВХОДИТ В РАБОТУ</th>
                                <th>ЦЕНА, РУБ.</th>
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
            </div>
        </section>
    );
}

export default DrillingPrices;