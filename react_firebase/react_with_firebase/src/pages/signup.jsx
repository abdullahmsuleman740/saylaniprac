import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import app from '../Firebase/config.js'


const auth = getAuth(app);
const signup = () => {

  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")


  const signuphandler = () => {

createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    // ...

     console.log("user credentials", userCredential);
    

  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // ..

     console.log("Error Code:", error.code);
      console.log("Error Message:", error.message);

  });
    
  }
  return (
    <>
      <div>signup</div>
      <br />

      <div >
        <input value={email} onChange={(e) => setemail(e.target.value)} type="email" placeholder='Enter your email' />
        <br />
        <br />

        <input value={password} onChange={(e) => setpassword(e.target.value)} type="password" placeholder='Enter your password' />
        <br />
        <br />
        <button onClick={signuphandler}>Sign up</button>
        <br />
        <br />
        <Link to="/login"><button>Go to login page</button></Link>
      </div>





    </>
  )
}

export default signup