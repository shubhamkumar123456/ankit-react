import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const PublicRoute = ({children}) => {  //children -->LoginPage
        
        let ctx = useSelector((state)=>state.user) // {isLoggedIn:true , user:{}}

        if(ctx.isLoggedIn===false ){
            return <Navigate to="/login" />
        }
        else{
            return children  
        }
  
}

export default PublicRoute
