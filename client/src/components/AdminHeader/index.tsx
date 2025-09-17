import React from 'react';
import { useNavigate } from 'react-router-dom';
// import axios, { AxiosError } from 'axios';

import s from "./AdminHeader.module.scss";
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { selectUser } from '../../redux/user/selectors';
import { logOut } from '../../redux/user/slice';
import axios from '../../axios';
import AddCar, { type CarData } from '../AddCar';
import EditeCar from '../EditeCar';


const menuItems = [
  { title: 'ДОБАВИТЬ АВТОМОБИЛЬ', route: '/admin-dashboard/addcar' },
  { title: 'УДАЛИТЬ АВТОМОБИЛЬ', route: '/admin-dashboard/deletecar' },
  { title: 'ОТЧЁТЫ', route: '/admin-dashboard/raports' },
];


const AdminHeader = () => {
  const [modalOpenAddCar, setModalOpenAddCar] = React.useState(false);
  const [editeDialogOpen, setEditeDialogOpen] = React.useState(false);

      const dispatch=useAppDispatch()
      const navigate=useNavigate()
      const {user} =useAppSelector(selectUser)

   const handleLogout = async() => {
    try {
        await axios.post('/auth/logout', {
            email: user?.email
        })
        window.localStorage.removeItem('token')
        dispatch(logOut())
        navigate('/') 
        console.log('Пользователь вышел из системы');

    } catch (error) {
        console.log('не удалось выйти из системы', error);
    }
  };

  
  const onTitleClick=(idx:number)=>{
    switch (idx) {
      case 0:
        setModalOpenAddCar(true);
        break;
      case 1:
        setEditeDialogOpen(true);
        break;
      default:
      return;
    }
    } 

  const onCloseAddCar=()=> {
    setModalOpenAddCar(false)
  }

  const onCloseEditeCar=()=> {
    setEditeDialogOpen(false)
  }

  return (
    <div className={s.header}>
      <div className={s.container}>
      <div className={s.logo} onClick={()=>{}}>
        <h3 style={{color: "#e13c3c", fontSize:"50px"}}> ADMIN</h3>
      </div>
      <nav className={s.nav}>
        {menuItems.map((item, index) => (
          <div
            className={s.nav_item}
            key={index}
          >
            <span className={s.nav_title} onClick={()=>{onTitleClick(index)}}>{item.title}</span>

          </div>
        ))}
      </nav>
      <button className={s.logoutButton} onClick={handleLogout}>
            Выйти
      </button>
    </div>
    <AddCar
        open={modalOpenAddCar}
        onClose={() => onCloseAddCar()}
        // onSave={handleSaveAddCar}
      />
    
    <EditeCar
        open={editeDialogOpen}
        onClose={() => onCloseEditeCar()}
      />

    </div>
  );
};


export default AdminHeader;
