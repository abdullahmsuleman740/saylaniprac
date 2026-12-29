import React, { useEffect, useState } from 'react'
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { Navigate } from 'react-router-dom';
import "tailwindcss";

const auth = getAuth();

const ProtectedRoute = ({ children }) => {

    const [user, setuser] = useState(null)
    const [loading, setloading] = useState(true)

    const getuser = () => {

        onAuthStateChanged(auth, (user) => {
            if (user) {
                // User is signed in, see docs for a list of available properties
                // https://firebase.google.com/docs/reference/js/auth.user
                const uid = user.uid;
                // ...
                console.log("user", user);
                setuser(user)


            } else {
                setuser(null)
                // User is signed out
                // ...
            }
setloading(false)

        });



    }

    useEffect(() => {
        getuser()

        return () => getuser()
    }, [])


   if (loading) {
    return <h1>Loading...</h1>
}


    // if (user) {
    //     return <Navigate to="/" />
    // }

   if (user) {
    return children;
} else {
    return <Navigate to="/login" replace />;
}
}

export default ProtectedRoute