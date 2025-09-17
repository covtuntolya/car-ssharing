import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Box
} from '@mui/material';
import axios, { AxiosError } from 'axios';
import { baseURL } from '../../axios';
import { useAppDispatch } from '../../redux/hooks';
import { addCar } from '../../redux/cars/slice';
import type { FilterType } from '../../redux/filter/types';
// import axios from '../../axios';

export type CarData={
  name: string,
  imageUrl: string,
  specs: string,
  type: string,
  price: string
}

export interface AddCarProps {
  open:boolean;
  onClose: ()=>void; 
  // onSave: (carData: CarData) => void;
}

export const carTypes = [
  { label: 'Седан', value: 'SEDAN' },
  { label: 'Универсал', value: 'UNIVERSAL' },
  { label: 'Минивэн', value: 'MINIVAN' },
  { label: 'Кроссовер', value: 'CROSSOVER' },
];


const AddCar:React.FC<AddCarProps>=({ open, onClose })=> {
  const [carData, setCarData] = useState({
    name: '',
    imageUrl: '',
    specs: '',
    type: '',
    price: ''
  });
  
  const dispatch=useAppDispatch()
  

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCarData({ ...carData, [e.target.name]: e.target.value });
  };

  const handleImageUpload=async(e:React.ChangeEvent<HTMLInputElement>)=> {
    try {
      const formData= new FormData()
      if (e.target.files && e.target.files.length > 0) {
        // теперь file точно не undefined или null
        const file = e.target.files[0];
        // console.log('file' , file);
        
        formData.append('image', file)
        const {data}=await axios.post(`${baseURL}/upload`, formData)
        setCarData({ ...carData, imageUrl: data.url });
        
      }
      
    } catch (error) {
      console.warn(error)
      console.log("ошибка загрузки изображения")
    }
    
  }

  const handleSave = async() => {
    // Здесь можно отправить данные на сервер или в Redux
    console.log('Сохранённый автомобиль:', carData);
    // const {name, imageUrl, specs, type, price}=carData
    const emptyFields = Object.entries(carData)
    .filter(([key, value]) => value === undefined || value === null || value === '')
    .map(([key]) => key);

    if (emptyFields.length > 0) {
    alert(`Не все поля заполнены, заполните следующие поля: ${emptyFields.join(', ')}`);
    }
    
    try {
      const type = carTypes.find(obj => obj.label === carData.type)?.value || '';
      const {data}=await axios.post(`${baseURL}/addcar`, {
        name: carData.name, 
        image: carData.imageUrl, 
        specs: carData.specs, 
        type: type, 
        price: Number(carData.price)
      })
           
      dispatch(addCar({
        id: data,
        name: carData.name, 
        image: carData.imageUrl, 
        specs: carData.specs, 
        type: type as FilterType, 
        price: Number(carData.price)
      }))
      setCarData({ name: '', imageUrl: '', specs: '', type: '', price: '' }); // очистка формы
      onClose(); //закрыываем модальное окно AddCar
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 400) {
          console.log(error.response.data.message);
          }
      }
    }
  }

  const onButtonClose=()=> {
    setCarData({ name: '', imageUrl: '', specs: '', type: '', price: '' }); // очистка формы
    onClose(); //закрыываем модальное окно AddCar
  }
  // sconsole.log(baseURL+carData.imageUrl);
  
  return (
    <Dialog  open={open} onClose={onButtonClose}>
      <DialogTitle sx={{ textAlign: 'center', fontSize: '24px' }} >Добавить автомобиль</DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1.2 }}>
        <TextField
          label="Марка"
          name="name"
          value={carData.name}
          onChange={handleChange}
          fullWidth
        />
        <div style={{ display: 'flex', justifyContent: 'center'}}>
          <div style={{ width: '90px', height: '60px', backgroundColor: '#72a6d6ff'}}>
              {carData.imageUrl && (
              <img
                style={{ width: '90px', height: '60px' }}
                src={baseURL + carData.imageUrl}
                alt="car image"
              />)}
          </div>
        </div>
        
        <label htmlFor="upload-image">
          <input
            accept="image/*"
            style={{ display: 'none' }}
            id="upload-image"
            type="file"
            onChange={handleImageUpload}
            required
          />
          <Button variant="outlined" component="span" > 
            Загрузить изображение
          </Button>
        </label>
       
        <TextField
          label="Опции"
          name="specs"
          value={carData.specs}
          onChange={handleChange}
          multiline
          rows={3}
          fullWidth
        />
        <TextField
          select
          label="Тип кузова"
          name="type"
          value={carData.type}
          onChange={handleChange}
          fullWidth
        >
          {carTypes.map((option) => (
            <MenuItem key={option.label} value={option.label}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Цена"
          name="price"
          value={carData.price}
          onChange={handleChange}
          type="number"
          fullWidth
        />
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button onClick={onButtonClose}>Отмена</Button>
        <Button variant="contained" onClick={handleSave}>Сохранить</Button>
      </DialogActions>
    </Dialog>
  );
}


export default AddCar