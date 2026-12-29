import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import app from '../Firebase/config.js'


const auth = getAuth(app);
const login = () => {

  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")

  const navigate = useNavigate()

  const loginhandler = () => {

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in 
        const user = userCredential.user;
        // ...
        console.log("user mila -->",user);

        if(user){
          navigate("/")
        }
        
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;

        console.log("error mila --> ",errorCode, errorMessage);
        
      });

  }
  return (
    <>
      <div>login</div>
      <br />

      <div >
        <input value={email} onChange={(e) => setemail(e.target.value)} type="email" placeholder='Enter your email' />
        <br />
        <br />

        <input value={password} onChange={(e) => setpassword(e.target.value)} type="password" placeholder='Enter your password' />
        <br />
        <br />
        <button onClick={loginhandler}>Login</button>
        <br />
        <br />
        <Link to="/signup"><button>Go to signup page</button></Link>
      </div>





    </>
  )
}

export default login