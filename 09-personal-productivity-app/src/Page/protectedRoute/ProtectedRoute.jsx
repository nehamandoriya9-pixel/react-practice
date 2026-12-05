import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { Navigate, useLocation } from 'react-router-dom';

export default function ProtectedRoute({children}) {
    const {isAuthenticated} = useContext(AuthContext);

    const location = useLocation();
    if (!isAuthenticated) {
        return <Navigate to="/login" replace state={{from : location}}/>
    }
    return children;
}
