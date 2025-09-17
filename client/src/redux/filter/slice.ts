import { createSlice } from '@reduxjs/toolkit'
import type { FilterType } from './types';


interface filterState {
  filterBy: FilterType | undefined
}

const initialState = {
  filterBy: undefined,
} as filterState

const filterSlice = createSlice({
  name: 'filterBy',
  initialState,
  reducers: {
    setFilter: (state, {payload}) => {
      state.filterBy= payload
    },
  },
})

export const {setFilter  } = filterSlice.actions;

export default filterSlice.reducer

