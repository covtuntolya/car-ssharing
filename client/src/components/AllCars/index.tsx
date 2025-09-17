import React from 'react'
import s from './AllCars.module.scss'
import CarCard from '../CarCard'
import { baseURL } from '../../axios'
import type { FilterType } from '../../redux/filter/types'
import { Link } from 'react-router-dom'

export type CarType= {
     id: number,
    name: string,
    image: string,
    specs: string,
    price: number,
    type: FilterType,
}

interface AllCarsProps {
  cars: CarType[]
}

// const cars : CarType[] = [
//   {
//     id: 1,
//     name: "Toyota Camry",
//     image: "https://i.simpalsmedia.com/999.md/BoardImages/320x240/aa0748e995a3f0ef641d0777020ff3db.jpg",
//     specs: "2.5L, 203 hp, Auto",
//     price: 28000,
//   },
//   {
//     id: 2,
//     name: "Honda Accord",
//     image: "https://i.simpalsmedia.com/999.md/BoardImages/320x240/aa0748e995a3f0ef641d0777020ff3db.jpg",
//     specs: "1.5L Turbo, 192 hp",
//     price: 27000,
//   },
//   {
//     id: 3,
//     name: "BMW 3 Series",
//     image: "https://i.simpalsmedia.com/999.md/BoardImages/320x240/aa0748e995a3f0ef641d0777020ff3db.jpg",
//     specs: "2.0L Turbo, 255 hp",
//     price: 42000,
//   },
//   {
//     id: 4,
//     name: "Audi A4",
//     image: "https://i.simpalsmedia.com/999.md/BoardImages/320x240/aa0748e995a3f0ef641d0777020ff3db.jpg",
//     specs: "2.0L Turbo, 261 hp",
//     price: 44000,
//   },
//   {
//     id: 5,
//     name: "Mercedes C-Class",
//     image: "https://i.simpalsmedia.com/999.md/BoardImages/320x240/aa0748e995a3f0ef641d0777020ff3db.jpg",
//     specs: "2.0L Turbo, 255 hp",
//     price: 45000,
//   },
//   {
//     id: 6,
//     name: "Hyundai Sonata",
//     image: "https://i.simpalsmedia.com/999.md/BoardImages/320x240/aa0748e995a3f0ef641d0777020ff3db.jpg",
//     specs: "2.5L, 191 hp",
//     price: 25000,
//   },
//   {
//     id: 7,
//     name: "Kia K5",
//     image: "https://i.simpalsmedia.com/999.md/BoardImages/320x240/aa0748e995a3f0ef641d0777020ff3db.jpg",
//     specs: "1.6L Turbo, 180 hp",
//     price: 24500,
//   },
//   {
//     id: 8,
//     name: "Tesla Model 3",
//     image: "https://i.simpalsmedia.com/999.md/BoardImages/320x240/aa0748e995a3f0ef641d0777020ff3db.jpg",
//     specs: "Electric, 271+ miles",
//     price: 39990,
//   },
//   {
//     id: 9,
//     name: "Mazda 6",
//     image: "https://i.simpalsmedia.com/999.md/BoardImages/320x240/aa0748e995a3f0ef641d0777020ff3db.jpg",
//     specs: "2.5L, 187 hp",
//     price: 26000,
//   },
// ];

const AllCars:React.FC<AllCarsProps> = ({cars}) => {
  return (
    <div className={s.car_grid}>
           
            {cars.map(car=> (
                <Link to={`/car/${car.id}`} key={car.id}>
                    <CarCard  id={car.id} name={car.name} image={baseURL+car.image} specs={car.specs} price={car.price} type={car.type}  />
                </Link>
            ))}
        
    </div>
  )
}

export default AllCars