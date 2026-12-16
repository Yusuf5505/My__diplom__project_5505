import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Nav.css';

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="nav">
      <div className="wrap nav-container">
        
        {/* Кнопка-бургер. Добавляем класс active, если меню открыто */}
        <button className={`burger-btn ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Само меню */}
        <ul className={`nav-list ${isOpen ? 'active' : ''}`}>
          
          <li><NavLink to="/" onClick={toggleMenu}>Главная</NavLink></li>
          
          <li className="nav-item-dropdown">
            <NavLink to="/about" onClick={toggleMenu}>О компании &#9662;</NavLink>
            <ul className="submenu">
              <li><NavLink to="/reviews" onClick={toggleMenu}>Отзывы</NavLink></li>
              <li><NavLink to="/faq" onClick={toggleMenu}>Ответы на вопросы</NavLink></li>
            </ul>
          </li>

          <li className="nav-item-dropdown">
            <NavLink to="/services" onClick={toggleMenu}>Копка колодцев &#9662;</NavLink>
            <ul className="submenu">
              <li><NavLink to="/services/drilling" onClick={toggleMenu}>Бурение колодцев</NavLink></li>
              <li><NavLink to="/services/cleaning" onClick={toggleMenu}>Чистка колодца</NavLink></li>
              <li><NavLink to="/services/deepening" onClick={toggleMenu}>Углубление колодца</NavLink></li>
            </ul>
          </li>

          <li><NavLink to="/water" onClick={toggleMenu}>Водоснабжение в доме</NavLink></li>
          
          <li className="nav-item-dropdown">
            <NavLink to="/septic" onClick={toggleMenu}>Септик из колец &#9662;</NavLink>
            <ul className="submenu">
              <li><NavLink to="/drainage" onClick={toggleMenu}>Дренаж участка</NavLink></li>
            </ul>
          </li>
          
          <li><NavLink to="/contacts" onClick={toggleMenu}>Контакты</NavLink></li>

          <div className="mobile-menu-contacts">
            <a href="tel:+79023454005">+7(902) 345-40-05</a>
            <a href="tel:+79685839052">+7(968) 583-90-52</a>
            <p>Режим работы: Пн–Вс с 8:00 до 21:00</p>
          </div>
        </ul>
      </div>
    </nav>
  );
}

export default Nav;