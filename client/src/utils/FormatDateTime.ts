import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import tz from "dayjs/plugin/timezone";

// подключаем плагины
dayjs.extend(utc);
dayjs.extend(tz);

export const FormatDateTime = (isoDate: string) => {
     if (!isoDate || !dayjs(isoDate).isValid()) {
        return 'Неверная дата';
     }
  return dayjs(isoDate)
    .tz('Europe/Chisinau')
    .format('DD.MM.YYYY HH:mm');
};
  