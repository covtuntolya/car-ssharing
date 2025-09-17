import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import axios from '../../axios'
import type { CarType } from '../../components/AllCars';
import type { FilterType } from '../filter/types';



export const fetchCars = createAsyncThunk(
  'cars/carsStatus',
  async (filterBy:FilterType | undefined, thunkAPI) => {

    try {
      
      const { data } = await axios.get('/cars', {
          params: filterBy ? { filterBy } : {}
      });
      return data
    } catch (error:any) {
       return thunkAPI.rejectWithValue(
         error.response?.data?.error || 'Registration failed'
       )
    }

   },
)

interface CarsState {
  cars: CarType[]
  loading: 'idle' | 'pending' | 'succeeded' | 'failed'
}

const initialState = {
  cars: [],
  loading: 'idle',
} as CarsState

const carsSlice = createSlice({
  name: 'cars',
  initialState,
  reducers: {
    deleteCar: (state, {payload}) => {
      state.cars=state.cars.filter(car=>car.id !== payload)
    },
    addCar: (state, action: PayloadAction<CarType>) => {
      state.cars.push(action.payload)
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCars.pending, (state) => {
      state.cars=[]
      state.loading='pending'
    }),
    builder.addCase(fetchCars.fulfilled, (state, {payload}) => {
      state.cars=payload
      state.loading='succeeded'
    }),
    builder.addCase(fetchCars.rejected, (state) => {
      state.cars=[]
      state.loading='failed'
    })
  } 
})

export const {  deleteCar, addCar} = carsSlice.actions;

export default carsSlice.reducer

