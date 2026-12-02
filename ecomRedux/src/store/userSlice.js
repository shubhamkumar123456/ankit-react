import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

let UserDetails = JSON.parse(localStorage.getItem('userLogin')) // {login: , email} , null-->false

console.log(UserDetails)
export const userSlice = createSlice({
  name: 'user',
  initialState: {
    isLoggedIn:UserDetails? UserDetails.login : false,
    email:UserDetails? UserDetails.email : ""
  },
  reducers: {
    loggedInUser:(state, action)=>{
          localStorage.setItem('userLogin',JSON.stringify({login:true , email:action.payload.email}));
            state.isLoggedIn = true;
            state.email = action.payload.email
              },
              
    logutUser:(state,action)=>{
      localStorage.removeItem('userLogin')
        state.isLoggedIn = false;
        state.email = "" 
         }
  }
})

export const {loggedInUser, logutUser } = userSlice.actions

export default userSlice.reducer