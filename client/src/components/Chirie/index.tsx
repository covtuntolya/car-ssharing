import { Outlet } from "react-router-dom"
import TimeMenu from "../TimeMenu"

import '../../App.css'
import s from './Chirie.module.scss'

const Chirie = () => {
  return (
    <div className='container'>
        <h1 className={s.title}>Аренда самых лучших машины по самым хорошим ценам</h1>
        <TimeMenu />
        <Outlet />
    </div>
  )
}

export default Chirie