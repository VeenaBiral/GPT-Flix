import { useState, useRef } from "react";
import Header from "./Header";
import { checkValidData } from "../utils/Validate";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true)
  const [errorMessage , setErrorMessage] = useState(null)
  const email = useRef(null);
  const password = useRef(null);

  console.log(email)
  console.log(password)


  const ToggleSignInform = () => {
      setIsSignInForm(!isSignInForm)
  }

  const handleSubmitButton = () =>{
     const message = checkValidData(email, password)
     setErrorMessage(message)
  }

  return (
    <div className="relative h-screen w-full ">
      <img
        className="w-full h-full object-cover"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/75b0ed49-75ab-4a63-bd45-37bc2c95cb73/web/IN-en-20250623-TRIFECTA-perspective_ae5833b7-6ce5-4e88-853e-014f38c506f1_large.jpg"
        alt="Netflix Background"
      />

      <form onSubmit={(e) => e.preventDefault()} className="absolute top-1/3 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-60 p-6 rounded-lg  w-80 text-white space-y-4">

        <h1 className="text-2xl"> {isSignInForm ? "Sign In" : "Sign Up"} </h1>

       {!isSignInForm && <input
          type="text"
          placeholder="Full Name"
          className="w-full p-2 rounded bg-gray-800 text-white "
        />}

        <input
          ref={email}
          type="text"
          placeholder="Email Address"
          className="w-full p-2 rounded bg-gray-800 text-white "
        />
        <input
          ref={password}
          type="password"
          placeholder="Password"
          className="w-full p-2 rounded bg-gray-800 text-white "
        />
        <p className="text-red-600">{errorMessage}</p>

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 p-2 rounded text-white"
          onClick={handleSubmitButton}
        >
          {isSignInForm ? "Sign In" : "Sign Up" }
        </button>
        <p onClick={ToggleSignInform}>New to Netflix? Sign up now</p>
      </form>
      <Header />
    </div>
  );
};

export default Login;
