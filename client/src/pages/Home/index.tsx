import s from './Home.module.scss'
import '../../App.css'
import TimeMenu from '../../components/TimeMenu'
import AllCars, { type CarType } from '../../components/AllCars'
import React from 'react'
import { useAppDispatch, useAppSelector } from '../../redux/hooks'
import { selectCars } from '../../redux/cars/selectors'
import { fetchCars } from '../../redux/cars/slice'
import { selectFilter } from '../../redux/filter/selectors'
import { setFilter } from '../../redux/filter/slice'
import qs from 'qs'

const Home = () => {
  const dispatch=useAppDispatch()

  const cars=(useAppSelector(selectCars))
  const filter =(useAppSelector(selectFilter)) || undefined
  // console.log(cars);
  
   React.useEffect(()=> {
    
     if (window.location.search) {
       const params=qs.parse(window.location.search.substring(1))
       dispatch(setFilter(params.filterBy))
     } else {
      dispatch(setFilter(undefined))
     }
      
    }, [window.location.search])
  

  React.useEffect(()=> {
   
    dispatch(fetchCars(filter.filterBy))
   
  }, [filter.filterBy])

  
  return (
    <div >
        <div className="container">
            <h1 className={s.title}>Аренда самых лучших машины по самым хорошим ценам</h1>
            <TimeMenu />
            <h2 className={s.title} style={{marginTop:"60px"}}>Автопрокат Кишинев</h2>
            <h4 className={s.titlePrices} style={{fontSize:'18px'}}>Посмотреть прайс-лист на аренду автомобиля в Кишиневе, Молдова. Мы предлагаем лучшее соотношение цены и качества</h4>
            <AllCars cars={cars} />
        </div>
    </div>
  )
}

export default Home