import React from 'react'
import s from './CarCard.module.scss'
import type {  CarType } from '../AllCars'

interface CarProps extends CarType {}


const CarCard:React.FC<CarProps> = ({image, name, specs, price}) => {
  return (
     <div className={s.car_card} >
          <img src={image} alt={name} />
          <h3>{name}</h3>
          <p>{specs}</p>
          <strong>{price} лей</strong>
          <button className={s.getCarButton}>Бронировать</button>
        </div>
  )
}

export default CarCard