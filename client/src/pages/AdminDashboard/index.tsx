import s from './AdminDashboard.module.scss';
import '../../App.css'
import { useNavigate } from 'react-router-dom';
import AdminHeader from '../../components/AdminHeader';
import TimeMenu from '../../components/TimeMenu';
import AllCars from '../../components/AllCars';
import { useAppSelector } from '../../redux/hooks';
import { selectCars } from '../../redux/cars/selectors';

const AdminDashboard = () => {

    const navigate=useNavigate()
    const cars=useAppSelector(selectCars)
   
  return (
    <div>
      <AdminHeader />
       <div className="container">
            <h1 className={s.title}>Аренда самых лучших машины по самым хорошим ценам</h1>
            <TimeMenu />
            <h2 className={s.title} style={{marginTop:"60px"}}>Автопрокат Кишинев</h2>
            <h4 className={s.titlePrices} style={{fontSize:'18px'}}>Посмотреть прайс-лист на аренду автомобиля в Кишиневе, Молдова. Мы предлагаем лучшее соотношение цены и качества</h4>
            <AllCars cars={cars} />
        </div>
     
      <div style={{display: "flex"}}>
        
      <button className={s.logoutButton} onClick={()=>navigate(-1)}>
        Назад
      </button>
      </div>
    </div>
   

  )
}

export default AdminDashboard