import React from 'react'
import s from './UserDashboard.module.scss';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { selectUser } from '../../redux/user/selectors';
import axios from '../../axios';
import { data, useNavigate } from 'react-router-dom';
import { logOut } from '../../redux/user/slice';
import { FormatDateTime } from '../../utils/FormatDateTime';
import { selectCars } from '../../redux/cars/selectors';

type BookingsProps= {
    id: 44,
		startingAt: string,
		endingAt: string,
		carId: number,
		userId: number,
    createdAt: string,
		updatedAt: string
}

const UserDashboard:React.FC  = () => {
  const dispatch=useAppDispatch()
  const navigate=useNavigate()
  const {user} =useAppSelector(selectUser)
  const [bookings, setBookings]=React.useState<BookingsProps[]>([])
  const cars=useAppSelector(selectCars)
  

  React.useEffect(()=> {
    const fetchOrdersById=async()=> {
      try {
      const {data}=await axios.get('/user-orders', {
        params: {
          userId: Number(user?.id)
        }
      }
    )
      setBookings(data)
    } catch (error: any) {
      console.error('Error fetching orders:', error.response.data.error);
    }
    }
    fetchOrdersById()
  }, [])

  const handleLogout = async() => {
    console.log('Пользователь вышел из системы');
    try {
        const res=await axios.post('/auth/logout', {
            email: user?.email
        })
        window.localStorage.removeItem('token')
        dispatch(logOut())
        navigate('/') 
    } catch (error) {
        console.log(error);
    }
  };

  const findCar=(id:number)=> {
    const car=cars.find(car=> (
      car.id===id
    ))
    return (car?.name);
    
  }

  return (
    <div className={s.container}>
      <h1 className={s.title}>{`Добро пожаловать ${user?.fullName}`}</h1>
      <div className={s.info}>
        <p><strong>Email:</strong> {user?.email}</p>
      </div>

      <div className={s.bookings}>
        <h2>Ваши бронирования</h2>
        <ul>
          {bookings.map((booking, index) => (
            <li key={index} style={{textAlign: 'left', padding: '0 500px'}}>
              <span>
                {`${FormatDateTime(booking.startingAt)} -- ${FormatDateTime(booking.endingAt)}`}
              </span>
              <span style={{marginLeft: "20px"}}>
                {findCar(booking.carId)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <button className={s.logoutButton} onClick={handleLogout}>
        Выйти
      </button>
    </div>
  );
};

export default UserDashboard 