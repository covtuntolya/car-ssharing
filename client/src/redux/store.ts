import { configureStore } from '@reduxjs/toolkit'
import userReducer from './user/slice'
import carsrReducer from './cars/slice'
import filterReducer from './filter/slice'
// ...

export const store = configureStore({
  reducer: {
    user: userReducer,
    cars: carsrReducer,
    filterBy: filterReducer,
  },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch