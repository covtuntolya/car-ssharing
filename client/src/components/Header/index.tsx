import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios, { AxiosError } from 'axios';
import qs from 'qs';

import s from "./Header.module.scss";
import AuthModal from '../AuthModal';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { selectUser } from '../../redux/user/selectors';
import { GetTokenFromLS } from '../../utils/GetTokenFromLS';
import { setUser } from '../../redux/user/slice';
import  {baseURL} from '../../axios';
import { FilterType } from '../../redux/filter/types';
import { setFilter } from '../../redux/filter/slice';

const menuItems = [
  { title: 'ГЛАВНАЯ СТРАНИЦА', route: '/', items: [] },
  { title: 'ВСЕ МАШИНЫ', route: '/', items: 
    [
      {title:'ПРОКАТ СЕДАНОВ', filterBy: FilterType.SEDAN}, 
      {title:'ПРОКАТ УНИВЕРСАЛОВ', filterBy: FilterType.UNIVERSAL}, 
      {title:'ПРОКАТ МИНИВЭНОВ', filterBy: FilterType.MINIVAN}, 
      {title:'ПРОКАТ КРОССОВЕРОВ', filterBy: FilterType.CROSSOVER}]
  },
  { title: 'ПРАВИЛА АРЕНДЫ',route: '/rules', items: [] },
  { title: 'КОНТАКТЫ', route: '/contacts', items: [] 
  }
];


const Header = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);
  const [modalOpen, setModalOpen] = React.useState(false);
  const {user}=useAppSelector(selectUser)
  const navigate=useNavigate()
  const dispatch=useAppDispatch()

  
  React.useEffect(()=> {
    const token= GetTokenFromLS()
    // console.log('token', token)
    
    if (!token) return 

      // const decode=jwtDecode(token)
      // console.log(decode);
    const getMe = async () => {
    try {
    const response = await axios.get(`${baseURL}/auth/getme`, {
      headers: {
        Authorization: `Bearer ${token}`
      }, 
    });
    dispatch(setUser(response.data))
    } catch (error) {
    // console.log('Ошибка проверки авторизации:', error);
     if (axios.isAxiosError(error)) {
    // Теперь TypeScript знает, что error — это AxiosError
    // console.log(error.response?.status)
    if (error.response?.status === 403)  {
      try {
        const res=await axios.post(`${baseURL}/auth/refresh`, {
          token: token
        })
        // window.localStorage.setItem('token',res.data.token);
        window.localStorage.setItem('token', res.data.token)
        const response = await axios.get(`${baseURL}/auth/getme`, {
          headers: {
            Authorization: `Bearer ${res.data.token}`
      }, 
    });
        dispatch(setUser(response.data))
      } catch (error) {
        console.error('не удалось обновить токен', error);
      }
    }
  } else {
    // Обработка других типов ошибок
    console.error('другая ошибка', error);
  }
      
   }
};

    getMe()
    
  }, [])
  
  // const loginValue=!user?.user?.fullName ? "LogIn" : user.user.fullName 
  
  const onClickMenu=(route:string, length:number|null)=> {
    {!length && navigate(route)}
    handleToggle(null)
  }

    const onClickFilter=(byType:string)=> {
    dispatch(setFilter(byType))
    const queryString=qs.stringify({
      filterBy:byType
    })
    navigate(`?${queryString}`)
    handleToggle(null)
  }

 

  const handleToggle = (index:number | null) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={s.header}>
      <div className={s.container}>
      <div className={s.logo} onClick={()=>navigate('/')}>
        <h3 style={{color: "#3a67b1", fontSize:"50px"}}>car </h3>
        <h3 style={{color: "black", fontSize:"50px"}}>-</h3>
        <h3 style={{color: "#e13c3c", fontSize:"50px"}}> sharing</h3>
      </div>
      <nav className={s.nav}>
        {menuItems.map((item, index) => (
          <div
            className={s.nav_item}
            key={index}
            onMouseEnter={() => handleToggle(index)}
            onMouseLeave={() => handleToggle(null)}
          >
            <span className={s.nav_title} onClick={()=>onClickMenu(item.route, item.items.length)}>{item.title}</span>

            {openIndex === index && item.items.length> 0 && (
              <ul className={s.dropdown}>
                {item.items.map((subItem, subIndex) => (
                  <li key={subIndex} onClick={()=>{onClickFilter(subItem.filterBy)}}>{subItem.title}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </nav>
      {!user?.fullName ? 
      <div className={s.login} onClick={()=>navigate('/autorization')}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-user-icon lucide-shield-user"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M6.376 18.91a6 6 0 0 1 11.249.003"/><circle cx="12" cy="11" r="4"/></svg>
        <span style={{fontSize:'18px'}}>
          LogIn
        </span>
      </div> : 
      <div className={s.login} onClick={()=>{navigate(`/${(user.role).toLowerCase()}-dashboard`)}}>    {/* редирект на /, где RedirectByRole направит по роли */}
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-user-icon lucide-shield-user"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M6.376 18.91a6 6 0 0 1 11.249.003"/><circle cx="12" cy="11" r="4"/></svg>
        <span style={{fontSize:'18px'}}>
          {user.fullName}
        </span>
      </div>}
      {!user?.fullName && modalOpen && 
      <AuthModal open={modalOpen} onClose={() => setModalOpen(false)} />}
    </div>
    </div>
  );
};


export default Header;

