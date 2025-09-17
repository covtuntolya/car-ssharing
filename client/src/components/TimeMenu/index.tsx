import s from './TimeMenu.module.scss'
import RentalDateTimePicker from '../RentalDateTimePicker';

const TimeMenu = () => {
  return (
    <div className={s.time_menu}>
        <div className={s.pointer_box}>
            {'Поиск подходящей машины'}
            <div className={s.pointer_tail}></div>
        </div>
        <RentalDateTimePicker />
    </div>
  );
};

export default TimeMenu;
