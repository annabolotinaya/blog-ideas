import photo from './assets/avatar.png'; 
import styles from './ContactsPage.module.css';

function ContactsPage() { 
    // TODO: Добавьте состояние для формы (опционально) 
    return ( 
    <div className={styles.container}> 
    <h1>Контакты разработчика</h1> 
    {
        <img  
        src={photo}  
        alt="Фото разработчика"  
        className={styles.photo} 
    /> 
    } 
    {<div className={styles.info}>
        <h2>Найджел Киплинг</h2>
        <h4>Архитектор цифровой эстетики</h4>
        <p>Я сделал этот сайт, потому что устал от уродливых лендингов, которые орут «смотри на меня, я дешёвка!». «Блог идей» — это как хороший костюм: безупречная структура, никакого визуального шума и всё сидит по фигуре. Здесь идеи не просто падают на страницу, они выходят на подиум. И да, кегль шрифта выверен до миллиметра, можете мне поверить.</p>
    </div>} 
    {
        <div className={styles.info}> 
    <h3>📧 Электронная почта</h3> 
    <a href="mailto:boloti@sfedu.ru?subject=Вопрос%20по%20блогу%20идей&body=Здравствуйте%2C%20" className={styles.emailLink}> 
        Написать разработчику 
    </a> 
    </div>
    } 
    {/* TODO: Добавьте социальные сети */} 
    </div> 
    ); 
    } 
    export default ContactsPage; 