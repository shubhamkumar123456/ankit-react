import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({children}) => {  //children -->LoginPage
        
        let ctx = useSelector((state)=>state.user) // {isLoggedIn:true , user:{}}

        if(ctx.isLoggedIn===false ){
            return children
        }
        else{
            return <Navigate to="/" replace/>
        }
  
}

export default ProtectedRoute
