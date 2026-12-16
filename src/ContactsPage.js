import ContactInfo from './Main/Component/ContactInfo/ContactInfo';
import './ContactsPage.css'; // Подключаем стили для страницы

function ContactsPage() {
    return (
        <div className="contacts-page">
            <div className="wrap">
                <h1 className="page-title">Контакты компании "EkoKolodec"</h1>
            </div>
            
            {/* Блок с карточками контактов */}
            <ContactInfo />
        </div>
    )
}
export default ContactsPage;