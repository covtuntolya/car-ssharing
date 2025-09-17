// components/CarDetail.jsx
import { useParams } from 'react-router-dom';
import axios, { baseURL } from '../../axios';
import {
  Box,
} from '@mui/material';
import {
  LocalizationProvider,
  DatePicker,
  TimePicker
} from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/ru';


dayjs.locale('ru');

import s from './CarDetail.module.scss'
import type { CarType } from '../../components/AllCars';
import React from 'react';
import { GetTokenFromLS } from '../../utils/GetTokenFromLS';
import { FormatDateTime } from '../../utils/FormatDateTime';
import { useAppSelector } from '../../redux/hooks';
import { selectUser } from '../../redux/user/selectors';

const CarDetail:React.FC=()=> {

      const [rentDate, setRentDate] = React.useState<Dayjs | null>(null);
      const [rentTime, setRentTime] = React.useState<Dayjs | null>(null);
      const [returnDate, setReturnDate] = React.useState<Dayjs | null>(null);
      const [returnTime, setReturnTime] = React.useState<Dayjs | null>(null);
      const [errMessage, setErrMessage]= React.useState<string>('')

      const [startDateTime, setStartDateTime]=React.useState<Dayjs | null>(null)
      const [endDateTime, setEndDateTime]=React.useState<Dayjs | null>(null)
      const [rentDays, setRentDays]=React.useState(0)


  const [car, setCar]=React.useState<CarType>()
  const { id } = useParams();
  const {user}=useAppSelector(selectUser)

  React.useEffect(()=> {
    const fetchCarById=async()=> {
        try {
            const { data } = await axios.get(`/car/${id}`);
            setCar(data)
        } catch (error:any) {
            if (error.response?.status === 404) {
            console.error('Машина не найдена');
            } else {
                console.error('Ошибка при получении машины:', error.message);
            }
        }
    }
    fetchCarById()
  }, [id])

  React.useEffect(()=> {

    if (rentDate && returnDate && rentTime && returnTime) {
        setStartDateTime(rentDate
            .hour(rentTime.hour())
            .minute(rentTime.minute()))
        
        setEndDateTime(returnDate
            .hour(returnTime.hour())
            .minute(returnTime.minute()))
    }

        
    
  }, [rentTime, returnTime, rentDate, returnDate])

  React.useEffect(() => {
  if (startDateTime && endDateTime) {
    const diffMs = endDateTime.diff(startDateTime);
    const diffDays = diffMs / (1000 * 60 * 60 * 24);
    setRentDays(Math.ceil(diffDays));
  }
}, [startDateTime, endDateTime]);


  if (!car) {
    return <h2>Машина не найдена</h2>;
  }

  const onClickBook=async()=> {
    setErrMessage('')
    const token=GetTokenFromLS()
    if (!token) {
        alert('Чтоб забронировать автомобиль нужно авторизироваться')
        return
    }
    try {
        if (rentDate && rentTime && returnDate && returnTime) {
    // все данные есть
       

        const {data}= await axios.post('/bookcar',
        { 
           id,
           userId:user?.id,
          startDateTime: startDateTime?.toISOString(),
          endDateTime: endDateTime?.toISOString()
        },  
        {
            headers: {
            Authorization: `Bearer ${token}`
            }
        }
        )
        alert(`Вы успешно забронировали автомобиль ${car.name} на эти дни : ${
            FormatDateTime(data.startingAt)} - ${FormatDateTime(data.endingAt)}`)
        // console.log(data.startingAt);
        // console.log(FormatDateTime(data.startingAt))
        
        } else {
            // какие-то данные отсутствуют
            alert('не все поля заполнены')
            return
        }
    } catch (error:any) {
        console.log(error.response.data.error)
        setErrMessage(error.response.data.error)
        alert(errMessage)
    }

  }

  return (
    <div className={`container ${s.car_detail}`}>
      <div>
        <img style={{width: '600px', height: '450px'}} src={baseURL+car.image} alt={car.name} />
      <h1 style={{marginTop:'15px', color: '#210be7ff'}} >{car.name}</h1>
      <p>Комплектация {car.specs}</p>
      <h3 style={{marginTop:'15px', color: '#e70b0bff'}}>Цена {car.price} лей</h3>
      </div>
      <div>
       <div className={s.dtPicker}>
               <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ru">
             <Box display="flex" flexDirection="column" gap={3} width='300px'>
       
               {/* <Typography variant="h6">Дата и время аренды</Typography> */}
               <DatePicker
                 label="Дата аренды"
                 value={rentDate}
                 onChange={setRentDate}
                 format="DD.MM.YYYY"
                 slotProps={{
                   textField: { fullWidth: true }
                 }}
               />
               <TimePicker
                 label="Время аренды"
               //   value={rentTime}
                defaultValue={null}
                 onChange={setRentTime}
                 ampm={false}
                 
                 slotProps={{
                   textField: { fullWidth: true }
                 }}
               />
       
               {/* <Typography variant="h6">Дата и время возврата</Typography> */}
               <DatePicker
                 label="Дата возврата"
                 value={returnDate}
                 onChange={setReturnDate}
                 format="DD.MM.YYYY"
                 slotProps={{
                   textField: { fullWidth: true }
                 }}
               />
               <TimePicker
                 label="Время возврата"
               //   value={returnTime}
                 defaultValue={null}
                 onChange={setReturnTime}
                 ampm={false}
                 
                 slotProps={{
                   textField: { fullWidth: true }
                 }}
               />
       
             </Box>
           </LocalizationProvider>
           
           </div>
           <div className={s.priceGrid}>
                <div className={s.label}>Цена за день</div>
                <div className={s.value}>{car.price} лей</div>

                <div className={s.label}>Количество дней</div>
                <div className={s.value}>x {rentDays}</div>

                <div className={`${s.label} ${s.total}`}>Финальная цена</div>
                <div className={`${s.value} ${s.total}`}>{car.price*rentDays} лей</div>
            </div>
           <button className={s.button} onClick={onClickBook}>Бронировать</button>
          
      </div>
    </div>
  );
}

export default CarDetail;

