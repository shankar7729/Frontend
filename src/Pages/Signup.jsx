import React from 'react'
import './Signup.css'

const Signup = () => {
  return (
    <div id="page">
        <div id="details">
            <div id="logo">
                <img src="src/assets/Instagram_logo.svg (1).png" style={{height:"70px"}}/>
                <p>Sign up to see photos and videos from your friends.</p>
                <button>Log in with Facebook</button>
            </div><br />
            <div id="input-details">
                <input type="text" placeholder='Mobile number or Email'/>
                <input type="text" placeholder='Password' />
                <input type="text" placeholder='Full Name'/>
                <input type="text" placeholder='Username'/>
                <p>People who use our service may have uploaded your contact information to Instagram. <span>Learn More</span></p>
                <p>By signing up, you agree to our <span>Terms , Privacy Policy </span> and <span> Cookies Policy  </span> .</p>
                <button>Sign Up</button>
            </div><br />
        </div>
        <div id="login">
            <p>Have an account?</p>
            <a href=''>Log in</a>
        </div>
      
    </div>
  )
}

export default Signup
