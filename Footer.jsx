import React from 'react'
import './footer.css'

const documents = [
  ['docs/policy', 'Политика обработки персональных данных'],
  ['docs/oferta', 'Публичная оферта'],
  ['personal_info', 'Согласие на обработку персональных данных'],
  ['promotional_info', 'Согласие на рассылку'],
  ['official_info', 'Сведения об образовательной организации']
]

export default function Footer(){
 return <footer>
  <div className="footWrap">
   <div className="footColumns">
    <div className="signature">
     <h2>Школа<br/>доктора Шурова</h2>
     <p>Онлайн-поддержка для людей с зависимостью и их близких</p>
     <p className="fine">Видеокурсы не являются медицинской услугой и не заменяют лечение. Если есть угроза жизни, звоните <a href="tel:112">112</a>.</p>
    </div>
    <div className="footLinks" role="navigation" aria-label="Разделы">
     <h3>Разделы</h3>
     <a href="#boxes">Для себя</a>
     <a href="#family">Для близких</a>
     <a href="#faq">Частые вопросы</a>
     <a href="#about">О школе</a>
    </div>
    <div className="footLinks">
     <h3>Документы</h3>
     {documents.map(([path,label])=><a key={path} href={'https://tvoi-shag.online/'+path} target="_blank" rel="noopener noreferrer">{label}</a>)}
    </div>
    <div className="footLinks">
     <h3>Контакты</h3>
     <a href="mailto:info@perviyshag1.getcourse.ru">info@perviyshag1.getcourse.ru</a>
     <a href="tel:+78005059751">+7 (800) 505-97-51</a>
     <a href="tel:+78005059749">+7 (800) 505-97-49</a>
     <a href="https://t.me/Shurovhelp911" target="_blank" rel="noopener noreferrer">Telegram · @Shurovhelp911</a>
     <a href="tel:+79257572815">По вопросам документации<br/>+7 (925) 757-28-15</a>
     <div className="fine">ИП Щербакова Нина Николаевна<br/>ИНН 463238620213<br/>ОГРНИП 324508100264433
      <address>Юридический адрес<br/>142720, Московская обл., г. Видное, р. п. Дрожжино, Новое ш., д. 11, кв. 141</address>
     </div>
    </div>
   </div>
   <div className="footBottom">© {new Date().getFullYear()} Школа доктора Шурова<a href="#top">Наверх ↑</a></div>
  </div>
 </footer>
}
