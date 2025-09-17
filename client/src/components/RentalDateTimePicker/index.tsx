import React, { useState } from 'react';
import {
  Box,
  TextField,
  Typography
} from '@mui/material';
import {
  LocalizationProvider,
  DatePicker,
  TimePicker
} from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/ru';

import s from './RentalDateTimePicker.module.scss'

dayjs.locale('ru');

const RentalDateTimePicker: React.FC = () => {
  const [rentDate, setRentDate] = useState<Dayjs | null>(dayjs());
  const [rentTime, setRentTime] = useState<Dayjs | null>(dayjs());
  const [returnDate, setReturnDate] = useState<Dayjs | null>(dayjs());
  const [returnTime, setReturnTime] = useState<Dayjs | null>(dayjs());

  return (
    <div >
    <div className={s.dtPicker}>
        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ru">
      <Box display="flex" flexDirection="row" gap={3} width='100%'>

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
    <button className={s.button}>Поиск машины</button>
    </div>
  );
};

export default RentalDateTimePicker;
