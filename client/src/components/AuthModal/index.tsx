import React, { useState } from 'react';
import {
  Modal,
  Box,
  Button,
  TextField,
  Typography,
  Tabs,
  Tab
} from '@mui/material';
import { useForm } from 'react-hook-form';
import s from './AuthModal.module.scss'
import { createUser, setUser, type UserResponse, } from '../../redux/user/slice';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { selectUser } from '../../redux/user/selectors';
import axios from '../../axios';

interface AuthodalProps {
    open: boolean;
    onClose: ()=>void;
}

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

const AuthModal:React.FC<AuthodalProps>=({ open, onClose })=> {
  const [tab, setTab] = useState(0);
  const dispatch=useAppDispatch()
  const user=useAppSelector(selectUser)

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const handleFormSubmit = async (data: any) => {
    if (tab === 0) {
      // console.log('Login data:', data);
      // Здесь можно добавить логику авторизации
      try {
        const resp=await axios.post('/auth/login', {
          email: data.email, 
          password: data.password, 
        })
       const token=resp.data
       try {
        const getMe=await axios.get('/auth/getme', {
          headers: {
           Authorization: `Bearer ${token}` 
          }
        })
        window.localStorage.setItem('token', token)
        dispatch(setUser(getMe.data))
       } catch (error) {
        console.error('ошибка получения аторизции', error);
       }
       
      } catch (error) {
        alert('не удалось авторизоваться')
      }
      
    } else {
      // console.log('Registration data:', data);
      // Здесь можно добавить логику регистрации
      try {
        const fetchData=await dispatch(createUser({
          email: data.email, 
          fullName: data.fullName, 
          password: data.password, 
          phoneNumber: data.phoneNumber
        }))
       
       
      } catch (error) {
        alert('Не удалось зарегестрироваться')
      }
    }
    reset();
    onClose();
  };

  const handleTabChange = (_: any, newValue: React.SetStateAction<number>) => {
    setTab(newValue);
    reset();
  };

  return (
    
        <Modal  open={open} onClose={onClose}
         slotProps={{
            backdrop: {
                sx: {
                    backgroundColor: 'rgba(0, 0, 0, 0.7)', // Темнее фон
                },
            },
         }}
        >
      <Box sx={style}>
        <Tabs value={tab} onChange={handleTabChange} centered>
          <Tab label="Вход" />
          <Tab label="Регистрация" />
        </Tabs>
         <div className={s.closeButton} onClick={()=>onClose()}>
            <span className={s.close}>x</span>
         </div>
        <form onSubmit={handleSubmit(handleFormSubmit)} style={{ marginTop: 20 }}>
        {tab === 1 && (
          <TextField
            label="Имя"
            fullWidth
            margin="normal"
            {...register('fullName', {
              required: 'Имя обязательно',
              pattern: {
                value: /^([A-ZА-ЯЁ][a-zа-яё]+)(-[A-ZА-ЯЁ][a-zа-яё]+)?$/,
                message: 'Некорректное имя',
              },
            })}
            error={!!errors.fullName}
            helperText={typeof errors.fullName?.message === 'string' ? errors.fullName.message : ''}
          />
        )}
        {tab === 1 && (
          <TextField
            label="Номер телефона"
            fullWidth
            margin="normal"
            {...register('phoneNumber', {
              required: 'Номер обязательно',
              pattern: {
                value: /^[1-9][0-9]{7}$/,
                message: 'Номер без нуля',
              },
            })}
            error={!!errors.phoneNumber}
            helperText={typeof errors.phoneNumber?.message === 'string' ? errors.phoneNumber.message : ''}
          />
        )}

          <TextField
            label="Email"
            fullWidth
            margin="normal"
            {...register('email', {
              required: 'Email обязателен',
              pattern: {
                value: /^\S+@\S+$/i,
                message: 'Некорректный email',
              },
            })}
            error={!!errors.email}
            helperText={typeof errors.email?.message === 'string' ? errors.email.message : ''}
          />

          <TextField
            label="Пароль"
            type="password"
            fullWidth
            margin="normal"
            {...register('password', {
              required: 'Пароль обязателен',
              minLength: {
                value: 6,
                message: 'Минимум 6 символов',
              },
            })}
            error={!!errors.password}
            helperText={typeof errors.password?.message === 'string' ? errors.password.message : ''}
          />

          {tab === 1 && (
            <TextField
              label="Подтвердите пароль"
              type="password"
              fullWidth
              margin="normal"
              {...register('confirmPassword', {
                required: 'Подтверждение пароля обязательно',
                validate: (value) =>
                  value === watch('password') || 'Пароли не совпадают',
              })}
              error={!!errors.confirmPassword}
              helperText={typeof errors.confirmPassword?.message === 'string' ? errors.confirmPassword.message : ''}
            />
          )}

          <Button 
            type="submit" 
            variant="contained" 
            fullWidth sx={{ mt: 2 }}
            disabled={user?.loading=='pending'} 
            >
            {tab === 0 ? 'Войти' : 'Зарегистрироваться'}
          </Button>
        </form>
      </Box>
    </Modal>
  );
}

export default AuthModal