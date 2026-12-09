import { useAuth } from "../hooks/useAuth";
import React from 'react'
import { Navigate } from "react-router";
import Loader from "../../../components/Loader";

const Protected = ({children}) => {
    const {loading, user} = useAuth()

    if(loading) {
        return <Loader message="Checking your session..." subtext="Verifying authentication" />
    }
    if(!user) {
        return <Navigate to={'/login'}/>
    }
  return children
}

export default Protected