
import { useState } from 'react';
import './LoginForm.css';

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  function clicked() {
    setShowPassword(!showPassword);
  }

  return (
    <>
      <div>
        <input
          placeholder="Email"
          className="input-box"
        />
      </div>

      <div>
        <input
          placeholder="Password"
          type={showPassword ? 'text' : 'password'}
          className="input-box"
        />

        <button onClick={clicked}>
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>

      <div>
        <button className="login">Login</button>
        <button className="sign-up">Sign up</button>
      </div>
    </>
  );
}

export default LoginForm;
