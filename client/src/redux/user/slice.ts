import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import axios from '../../axios'


export interface UserResponse {
    id: number;
    email: string;
    role: string;
    fullName:string;
}

interface RegisterParams {
  email: string;
  fullName: string;
  password: string;
  phoneNumber: string;
}


// First, create the thunk
export const createUser = createAsyncThunk<UserResponse, RegisterParams>(
  'users/createUserStatus',
  async (params, thunkAPI) => {
    const {email, fullName, password, phoneNumber}=params
    try {
         const res= await axios.post('/auth/register', {
                  email, 
                  fullName, 
                  password, 
                  phoneNumber
                }, 
            )
          const token=res.data
          window.localStorage.setItem('token', token)
        if (token) {
          try {
            const getMe=await axios.get('/auth/getme', {
              headers: {
                Authorization: `Bearer ${token}`
              }, 
            });
            return getMe.data
          } catch (error) {
            console.log('Ошибка проверки авторизации:', error);
          }
        }
    } catch (error:any) {
         return thunkAPI.rejectWithValue(
        error.response.data.error || 'Registration failed'
      );
    }
  },
)

interface UserState {
  user: UserResponse | null
  loading: 'idle' | 'pending' | 'succeeded' | 'failed'
}

const initialState = {
  user: null,
  loading: 'idle',
} as UserState

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserResponse>) => {
      state.user= action.payload
      state.loading='succeeded'
    },
    logOut: (state) => {
      state.user= null
      state.loading='idle'
    },
  },
  extraReducers: (builder) => {
    builder.addCase(createUser.pending, (state) => {
      state.user=null
      state.loading='pending'
    }),
    builder.addCase(createUser.fulfilled, (state, {payload}) => {
      state.user=payload
      state.loading='succeeded'
    }),
    builder.addCase(createUser.rejected, (state) => {
      state.user=null
      state.loading='failed'
    })
  } 
})

export const { setUser, logOut } = userSlice.actions;

export default userSlice.reducer

