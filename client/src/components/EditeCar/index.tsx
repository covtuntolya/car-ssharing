// DeleteCarsDialog.tsx

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Box,
  Typography,
  Divider,
  Stack,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useSelector } from 'react-redux';
import axios, { baseURL } from '../../axios';
import { selectCars } from '../../redux/cars/selectors';
import { useAppDispatch } from '../../redux/hooks';
import { deleteCar } from '../../redux/cars/slice';

interface EditeCarsDialogProps {
  open: boolean;
  onClose: () => void;
}

const EditeCarsDialog: React.FC<EditeCarsDialogProps> = ({ open, onClose }) => {
  const dispatch = useAppDispatch();
  const cars = useSelector(selectCars);
  const [loadingId, setLoadingId] = useState<number | null>(null);

  const handleDelete = async (id: number) => {
    try {
      await axios.post('/deletecar', {
        id: id
      })
      dispatch(deleteCar(id));
    } catch (error) {
      console.error('Ошибка при удалении машины:', error);
    } finally { 
      setLoadingId(null);
    }
  };

  const handleEdite=(id: number)=> {

  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ textAlign: 'center' }}>
        Удаление автомобилей
      </DialogTitle>

      <DialogContent>
        {cars.length === 0 ? (
          <Typography align="center" color="text.secondary">
            Машины не найдены
          </Typography>
        ) : (
          <List>
            {cars.map((car) => (
              <Box key={car.id}>
                <ListItem
                  secondaryAction={
                    <Stack direction="row" spacing={1}>
                      <IconButton
                      edge="end"
                      aria-label="edite"
                      onClick={() => handleEdite(car.id)}
                      disabled={loadingId === car.id}
                    >
                      <EditIcon color="primary"/>
                    </IconButton>
                    <IconButton
                      edge="end"
                      aria-label="delete"
                      onClick={() => handleDelete(car.id)}
                      disabled={loadingId === car.id}
                    >
                      <DeleteIcon color="error" />
                    </IconButton>
                    </Stack>
                    
                  }
                >
                  <Box
                    component="img"
                    src={baseURL + car.image}
                    alt={car.name}
                    sx={{
                      width: 60,
                      height: 40,
                      objectFit: 'cover',
                      borderRadius: 1,
                      mr: 2,
                    }}
                  />
                  <ListItemText
                    primary={car.name}
                    secondary={`Цена: ${car.price} ₽ | Тип: ${car.type}`}
                  />
                </ListItem>
                <Divider />
              </Box>
            ))}
          </List>
        )}
      </DialogContent>

      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button onClick={onClose}>Закрыть</Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditeCarsDialog;
