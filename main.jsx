import React,{useState,useRef,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'
import Footer from './Footer.jsx'

const boxes=[
 {title:'Трезвый старт',who:'Хочу бросить пить с Нового года',price:30990,extras:[],widget:1704978,key:'6ae042cc4f38af96d45116eeb43704a1d2540a26'},
 {title:'Спокойный и трезвый',who:'Пью, чтобы снять тревогу и напряжение',price:33990,extras:[['Видеокурс по тревоге',9900]],widget:1704986,key:'0a82479d6543db93756d719fc085ed18aac690d8'},
 {title:'Личный разбор',who:'Уже пробовал бросить, но снова начинал пить',price:36990,extras:[['Личная консультация психолога',6000],['Видеокурс «Новый старт»',9900]],widget:1705000,key:'26275158a3b6bb3f0528d2a5aa6b1445cc258a85'},
 {title:'Сначала посмотрите сами',price:0,widget:1705036,key:'f8c15997e4a0924ce921efec79a1640495c4f5c9'}
]
const rub=n=>n.toLocaleString('ru-RU')+' ₽'
const logo=<strong>Школа доктора Шурова</strong>
const questions=[
 ['Когда начнутся встречи?', 'Группа стартует 13 января 2027 года. Все восемь встреч с психологом проходят онлайн, подключаться можно из дома.'],
 ['Чем отличаются три бокса?', 'В каждом есть групповая онлайн-реабилитация. Во втором добавлен курс по тревоге. В третьем вы сможете лично обсудить с психологом причины срывов и пройти курс «Новый старт».'],
 ['Можно ли оплатить частями?', 'Да, для всех трёх онлайн-боксов доступна оплата частями. Выбрать бокс по праздничной цене можно до 3 января 2027 года включительно.'],
 ['Что входит в бесплатное знакомство с центром?', 'Вы сможете поговорить с командой, посмотреть центр онлайн или вживую и узнать стоимость программы. Проживание и реабилитация оплачиваются отдельно, от 100 000 ₽ в месяц.']
]
function breakdown(box){
 const rows=[['8 онлайн-встреч с психологом в группе',39990],...(box.extras||[])]
 return {rows,total:rows.reduce((sum,[,price])=>sum+price,0)}
}
function Checkout({box,close}){
 const {rows,total}=breakdown(box)
 const modal=useRef(),slot=useRef()
 const [state,set]=useState('loading')
 useEffect(()=>{
  const el=slot.current,dialog=modal.current
  dialog.showModal()
  let settle
  const sized=()=>el.querySelector('iframe')?.getBoundingClientRect().height>100
  const check=()=>{
   clearTimeout(settle)
   if(sized())settle=setTimeout(()=>{if(sized())set('ready')},100)
  }
  const observer=new ResizeObserver(check)
  observer.observe(el)
  const timer=setTimeout(()=>set(s=>s==='loading'?'error':s),25000)
  const script=document.createElement('script')
  script.id=box.key
  script.src='https://tvoi-shag.online/pl/lite/widget/script?id='+box.widget
  script.onload=()=>{
   if(el.isConnected && script.parentNode===el) window['startWidget'+box.key]?.()
   el.querySelector('iframe')?.setAttribute('title',box.title)
  }
  script.onerror=()=>set('error')
  el.append(script)
  return ()=>{clearTimeout(settle);clearTimeout(timer);observer.disconnect();dialog.close()}
 },[box])
 return <dialog className={state} ref={modal} onCancel={close} aria-label={box.title} onClick={e=>{if(e.target===modal.current)close()}}>
 {state==='loading'&&<button type="button" className="loader" aria-label="Отменить загрузку" onClick={close}>
 <svg role="status" aria-label="Загрузка формы" width="36" height="36" viewBox="0 0 36 36">
 {Array.from({length:10},(_,i)=><path key={i} d="M18 3V9" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" opacity={0.14+i*.095} transform={'rotate('+i*36+' 18 18)'}/>)}
 </svg></button>}
 <div className="inside" aria-hidden={state==='loading'}>
 <button className="cross" aria-label="Закрыть" onClick={close}><svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="M8 8l8 8m0-8-8 8" stroke="#525259" strokeWidth="1.75" strokeLinecap="round"/></svg></button>
 <small>{box.price?'Оформление бокса':'Знакомство с центром'}</small><h3 id="selection">{box.title}</h3>
 <p>{box.price?rub(box.price):'Бесплатно'}</p>
 {box.price>0&&<dl className="receipt">
 {rows.map(([name,price])=><div key={name}><dt>{name}</dt><dd>{price?rub(price):'Бесплатно'}</dd></div>)}
 <div><dt>По отдельности</dt><dd>{rub(total)}</dd></div>
 </dl>}
 {state==='error'&&<p role="alert">Форма не загрузилась. <a href={'https://tvoi-shag.online/pl/lite/widget/widget?id='+box.widget} target="_blank" rel="noreferrer">Открыть отдельно</a></p>}
 <div ref={slot} className="widget"/></div></dialog>
}
function GlassButton({box,select}){
 const ref=useRef(null)
 function track(e){
  const rect=ref.current.getBoundingClientRect()
  ref.current.style.setProperty('--spot', (e.clientX-rect.left)/rect.width*100+'%')
 }
 return <button ref={ref} className="action" aria-label={(box.price?'Выбрать бокс «':'Оставить заявку «')+box.title+'»'}
 onPointerMove={track} onPointerLeave={()=>ref.current.style.removeProperty('--spot')}
 onClick={()=>select(box)}>{box.price?'Выбрать':'Записаться'}</button>
}
const audience=['Для тех, кто решил бросить пить с Нового года.', 'Для тех, кто пьёт, чтобы снять тревогу и напряжение.', 'Для тех, кто уже пробовал бросить пить, но срывался.', 'Для тех, чей близкий пьёт или употребляет наркотики и не может остановиться дома.']
const captions=['Поезд в заснеженных горах','Катание на коньках в лунном свете','Снегири на ветке','Заснеженный дом с освещёнными окнами']
const descriptions={
 'Видеокурс по тревоге':'Как справляться с тревогой и напряжением без алкоголя.',
 'Личная консультация психолога':'Один на один с психологом вы обсудите, что предшествовало срыву.',
 'Видеокурс «Новый старт»':'Курс для тех, кто хочет вернуться к трезвости после срыва.'
}
const familyItems=[
 ['Разговор с командой',0,'С руководителем центра, психологом и человеком, который сам проходит путь выздоровления.'],
 ['Экскурсия по центру',0,'Посмотрите центр онлайн или приезжайте лично.'],
 ['Расчёт стоимости',0,'Узнайте, сколько будет стоить программа для вашей семьи.']
]
function Offer({box,i,select}){
 const paid=box.price>0
 const {total,rows}=breakdown(box)
 const items=paid?[
  ['Групповая онлайн-реабилитация',rows[0][1],'8 встреч с психологом. Подключайтесь из дома с 13 января.'],
  ...box.extras.map(([name,price])=>[name,price,descriptions[name]])
 ]:familyItems
 return <article className={'offer tone'+i} id={paid?undefined:'family'} aria-label={box.title}>
  <div className="info">
   <h3>{['Поддержка в группе','Работа с тревогой','Личный разбор с психологом','Для близких'][i]}</h3>
   <p className="who">{audience[i]}</p>
  </div>
  <div className="preview">
   <div role="img" aria-label={captions[i]} className={'print print'+i}/>
   <div className="byline">
    <div><b>{box.title}</b><p>{paid?<>{rub(box.price)} <s>{rub(total)}</s></>:'Знакомство бесплатно'}</p></div>
    <GlassButton box={box} select={select}/>
   </div>
  </div>
  <dl aria-label={'Состав бокса «'+box.title+'»'} className="rail">
   {items.map(([name,price,detail])=><div key={name}>
    <dt>{name}</dt><dd className="fee">{rub(price)}</dd><dd className="explain">{detail}</dd>
   </div>)}
  </dl>
  <div className="terms">{paid?<p>Экономия <b>{rub(total-box.price)}</b></p>:<><p>Реабилитация в центре от <b>100 000 ₽ в месяц</b>.</p><p>Если решите заехать до 8 января, семья получит видеокурс для близких бесплатно вместо 9 900 ₽.</p></>}</div>
 </article>
}
function Showcase({select}){
 return <section className="showcase" id="boxes">
  <h2>Выберите свой бокс</h2>
  <p className="preface">Цены на онлайн-программы действуют до 3 января включительно. Можно оплатить частями.</p>
  {boxes.map((box,i)=><Offer key={box.key} {...{box,i,select}}/>)}
 </section>
}
function App(){
 const [choice,select]=useState(null)

 return <><main>
 <header id="top"><div className="intro">{logo}
 <h1>Новый год<br/>без алкоголя</h1>
 <p>Три бокса с поддержкой психолога для тех, кто хочет бросить пить, и бесплатное знакомство с центром для близких.</p>
 <nav><a href="#boxes">Для себя <span>↓</span></a><a href="#family">Для близкого <span>↓</span></a></nav></div></header>
 <Showcase select={select}/>
 <section className="faq" id="faq"><h2>Частые вопросы</h2><div className="group">{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
 <section id="about"><h2>О школе</h2><p>В онлайн-школе доктора Шурова врачи и психологи помогают людям с зависимостью, их близким и всем, кто устал жить в тревоге и хаосе. Мы объясняем, что с вами происходит, и даём инструменты, которые можно применять уже сейчас.</p></section>
 {choice&&<Checkout box={choice} close={()=>select(null)}/>}</main><Footer/></>
}
createRoot(document.getElementById('root')).render(<App/>)