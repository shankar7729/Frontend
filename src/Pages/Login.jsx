import React from 'react'
import './Signup.css'

const Login = () => {
  return (
    <div>
      <div id="loginpages">
        <div id="wallpaper"></div>
        <div id="login-details">
            <div id="insta-logo"></div>
            <div id="login-place">
              <input type="text" placeholder='Phone number, Username or Email'></input>
               <input type="text" placeholder='Password'></input>
                
                <button>Log in</button>
            </div>
            <div id="login-links">
                <a href=''>Log in with Facebook</a><br />
                <a href=''>Forgot password?</a><br />
                <span>Don't have an account? <a href=''>Sign Up</a></span>
            </div>
        </div>
        
      </div>
      <div id="footer"></div>
    </div>
  )
}

export default Login
