
import React from 'react'
import { getAuth, signOut } from 'firebase/auth'
import app from '../Firebase/config'

const auth = getAuth(app)

const Home = () => {

    const Logouthandler = () => {

        signOut(auth)
            .then(() => {
                console.log("Logout successful!")
            })
            .catch((error) => {
                console.log("Logout error:", error.message)
            })

    }

    return (
        <>
            <div>This is our Main page</div>

            <button onClick={Logouthandler}>
                Logout
            </button>
        </>
    )
}

export default Home
