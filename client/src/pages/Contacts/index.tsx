import { Link } from 'react-router-dom';
import s from './Contacts.module.scss'

const Contacts = () => {
    return (
    <div className={s.contactss}>
        <div className={s.menu}>
                <h1 style={{color: "white"}}>Контакты</h1>
                <div className={s.link_menu}>
                    <Link to='/' >На главную</Link>
                    <span> &gt; Контакты</span>
                </div>
        </div>
        <h2 style={{marginTop:'40px', color: '#28367cff',fontWeight: '900'}}>МЫ К ВАШИМ УСЛУГАМ</h2>
        <div className={s.menu_info}>
            <div className={s.info}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-check-inside-icon lucide-map-pin-check-inside"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><path d="m9 10 2 2 4-4"/></svg>
                <h3>КОНТАКТЫ</h3>
                <p>Кишинёв</p>
            </div>
            <div className={s.info}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone-call-icon lucide-phone-call"><path d="M13 2a9 9 0 0 1 9 9"/><path d="M13 6a5 5 0 0 1 5 5"/><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>
                <h3>ТЕЛЕФОН</h3>
                <p>079188998</p>
            </div>
            <div className={s.info}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail-icon lucide-mail"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
                <h3>ЭЛ. ПОЧТА</h3>
                <p>covtuntolya@gmail.com</p>
            </div>
        </div>
    </div>
    )
}

export default Contacts;