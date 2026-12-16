import './Modal.css'; 


function Modal({ isOpen, onClose }) {
  
  if (!isOpen) return null;

  return (
   
    <div className="modal-overlay" onClick={onClose}>
      
   
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
       
        <button className="modal-close" onClick={onClose}>✕</button>

        <h2 className="modal-title">Оставить заявку</h2>
        <p className="modal-subtitle">
          Мы перезвоним в течение 15 минут и ответим на все, интересующие вас, вопросы.
        </p>

       
        <form 
          className="modal-form" 
          onSubmit={(e) => {
            e.preventDefault(); 
            alert("Заявка успешно отправлена!"); 
            onClose(); 
          }}
        >
          <input type="text" placeholder="Ваше имя" required />
          <input type="tel" placeholder="+7 (000) 000-00-00" required />
          <textarea placeholder="Ваше сообщение" rows="4"></textarea>
          
          <label className="modal-checkbox-label">
            <input type="checkbox" required />
            <span>Нажимая кнопку «Оставить заявку», я принимаю условия Политики конфиденциальности</span>
          </label>

          <button type="submit" className="modal-submit-btn">Оставить заявку</button>
        </form>

      </div>
    </div>
  );
}

export default Modal;