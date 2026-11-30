import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    isLoggedIn:false,
    user:{}
  },
  reducers: {
    loggedInUser:(state, action)=>{
            state.isLoggedIn = true;
            state.user = action.payload
    },
    logutUser:(state,action)=>{
        state.isLoggedIn = false;
        state.user = {}
    }
  }
})

export const {  } = userSlice.actions

export default userSlice.reducer