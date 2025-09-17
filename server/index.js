import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import * as dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken'
import multer from 'multer'

import {generateTokens} from './utils/generateTokens.js'
import checkAuth from './utils/checkAuth.js'
import { console } from 'inspector/promises';

dotenv.config();  // загружает переменные из .env → process.env


const app = express();
const PORT = 5000;
const prisma = new PrismaClient();
const router = express.Router();

const storage=multer.diskStorage({
  destination: (req, file, cb)=> {
    cb(null, 'uploads')
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname)
  }
})

const upload = multer({ storage: storage });

app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use('/uploads', express.static('uploads'))



app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


app.get('/auth/getme', checkAuth, async (req, res) => {
  // console.log("'/getme'", req.userId)
  try {
    const findUser=await prisma.user.findUnique({
        
      where: {id:req.userId}
    })
    if (!findUser) { return  res.status(404).json({ message: 'Пользователь не найден' })}

    // const { password: _, ...user } = findUser;
    res.json({
      id:findUser.id, 
      fullName: findUser.fullName, 
      email: findUser.email, 
      role: findUser.role
    });

  } catch (error) {
    res.status(404).json({ message: 'ответ не получен' })
  }

});

app.post('/auth/refresh', async (req, res) => {
   const decoded = jwt.decode(req.body.token);

  const findUser=await prisma.user.findUnique({
    where: {id: decoded.userId}
  })
    
  const refreshToken=findUser.token
  
  if (!refreshToken) {
    return res.status(405).json({messsage: 'нет рефреш токена'})}   
  
  try {
    const payload =jwt.verify(refreshToken, process.env.REFRESH_SECRET)
    const user = await prisma.user.findUnique({ where: { id: payload.userId } });

    if (!user || !user.token ) return res.send(405);

    const {accessToken: newAccessToken, refreshToken: newRefreshToken}=generateTokens(user)

    await prisma.user.update({
    where: {id: user.id},
    data: {token: newRefreshToken}
  })

  //  res.
  //   cookie('refreshToken', newRefreshToken, {
  //   httpOnly: true,
  //   secure: true,
  //   sameSite: 'Strict',
  //   maxAge: 7 * 24 * 60 * 60 * 1000 // 7 дней
  // })
      res.json({ token: newAccessToken });
  } catch (error) {
    return res.status(405);
  }
})

app.post('/auth/login', async (req, res)=> {
  const {email, password}=req.body
  const findUser= await prisma.user.findUnique({where: {email:email}})

  if (!findUser) return res.status(400).json({ messsage: 'неверный логин или пароль'  });

  try {
    // Сравнение паролей
    const match = await bcrypt.compare(password, findUser.password);
    if (match) {
      const {accessToken, refreshToken}=generateTokens(findUser)
      try {
        await prisma.user.update({
        where: {email},
        data: {token: refreshToken}
        })
        res.json(accessToken, { message: 'Успешная авторизация' });
      } catch (error) {
        res.status(500).json({ message: 'Ошибка сервера' });
      }
      
    } else {
      res.status(401).json({ message: 'Неверный email или пароль' });
    }
  } catch (err) {
    res.status(500).json({ message: 'Ошибка сервера' });
  }
  
})

app.post('/auth/register', async (req, res)=> {
  const {fullName, phoneNumber, email, password}=req.body
  const findUser= await prisma.user.findUnique({where: {email:email}})

  if (findUser) return res.status(400).json({ messsage: 'User already exists'  });

  const hashedPassword= await bcrypt.hash(password, 10)
  

  const user = await prisma.user.create({
    data: { fullName, phoneNumber, email, password:hashedPassword, role: "USER" }
  });

  const { accessToken, refreshToken } = generateTokens(user);
  console.log('Generated refreshToken:', refreshToken)

  await prisma.user.update({
    where: {id: user.id},
    data: {token: refreshToken}
  })

// Отправляем access, refresh — в HttpOnly cookie


  // .cookie('refreshToken', refreshToken, {
  //   httpOnly: true,
  //   secure: process.env.NODE_ENV === 'production',  // true на проде, false локально
  //   sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
  //   path: '/',
  //   maxAge: 7 * 24 * 60 * 60 * 1000
  // })
  res.json(accessToken);
})

app.post('/auth/logout', async (req, res)=> {
  const { email}=req.body
  try {
    const findUser = await prisma.user.update({
      where: { email },
      data: { token: null }
    });

    return res.status(200).json({ message: 'Успешный выход из системы' });
  } catch (error) {
    console.error('Logout error:', error);

    // Это значит, что пользователь не найден или другой баг
    return res.status(400).json({ message: 'Не удалось выйти из аккаунта (logout)' });
  }
})

app.post('/upload', upload.single('image'), (req, res) => {
  res.json({
    url: `/uploads/${req.file.originalname}`
  })
})

app.post('/addcar', async (req, res) => {
  try {
    const { name, image, specs, type, price}=req.body
     console.log('Пришел запрос с данными:', req.body);
    console.log('Тип price:', typeof price);
    const newCar=await prisma.car.create({
    data: {name, image, specs, type, price}
    })
    res.json(newCar.id)
  } catch (error) {
    console.error('Ошибка при добавлении автомобиля:', error); 
    return res.status(500).json({ message: 'Не удалось добавить автомобиль' });
}
})

app.get('/cars', async (req, res) => {
  try {
    const filterBy = req.query.filterBy;
    let cars
    if (!filterBy) {
      cars=await prisma.car.findMany()
      if (!cars) { return  res.status(404).json({ message: 'Машины не найдены' })}
    } else {
      cars=await prisma.car.findMany({
        where: {type: filterBy}
      })
      if (!cars) { return  res.status(404).json({ message: 'Машины не найдены' })}
    }
    

    res.json(cars);

  } catch (error) {
    res.status(404).json({ message: 'запрос машин не удался' })
  }

});

app.post('/deletecar', async (req, res) => {
  try {
    const { id}=req.body
    if (!id) {
      return res.status(400).json({ message: 'ID обязателен' });
    }
    const findCar=await prisma.car.findUnique({
      where: {id: Number(id)}
    })
    if (!findCar) {
      return res.status(404).json({ message: 'Автомобиль не найден' });
    }
     // Удаление машины
    await prisma.car.delete({
      where: { id: Number(id) },
    });
   
    res.json({ message: 'Автомобиль успешно удалён', id });
  } catch (error) {
    console.error('Ошибка при удалении автомобиля:', error); 
    return res.status(500).json({ message: 'Не удалось удалить автомобиль' });
}
})

// GET /car/:id
app.get('/car/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const car = await prisma.car.findUnique({
      where: { id : Number(id)},
    });

    if (!car) {
      return res.status(404).json({ error: 'Car not found' });
    }

    res.json(car);
  } catch (error) {
    console.error('Error fetching car:', error);
    res.status(500).json({ error: 'Server error' });
  }
  // ress.json(car);
});

app.post('/bookcar', checkAuth, async (req, res) => {
  const {id, userId, startDateTime, endDateTime}=req.body
   try {
      // const startDateTime = new Date(`${rentDate}T${rentTime}`);
      // const endDateTime = new Date(`${returnDate}T${returnTime}`);
      if (startDateTime >= endDateTime) {
         return res.status(400).json({ error: 'Дата возврата должна быть позже даты аренды' });
      }

      // 🔎 Проверка на пересечение
    const overlappingReservations = await prisma.reservationPeriod.findFirst({
      where: {
        carId: Number(id),
        AND: [
          {
            startingAt: { lt: endDateTime } // existing start < new end
          },
          {
            endingAt: { gt: startDateTime } // existing end > new start
          }
        ]
      }
    });

    if (overlappingReservations) {
      return res.status(400).json({
        error: 'Автомобиль уже забронирован в выбранный период'
      });
    }

      const data= await prisma.reservationPeriod.create({
        data: {
          startingAt: startDateTime,
          endingAt: endDateTime,
          carId: Number(id),
          userId: Number(userId)
        }
      })
      res.json(data)
      // res.json({ message: 'Автомобиль успешно забронирован', id });
    } catch (error) {
      return res.status(500).json({ error: 'Не удалось забронировать автомобиль' });
    }
 
})

app.get('/user-orders', async (req, res) => {
  const {userId } = req.params;

  try {
    const orders = await prisma.reservationPeriod.findMany({
      where: { userId},
    });

    if (!orders) {
      return res.status(404).json({ error: 'Car not found orders' });
    }

    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Server error' });
  }
 
});