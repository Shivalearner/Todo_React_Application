import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login(props) {
  // State Variable
  const Navigate=useNavigate()
  const [username, setusername] = useState("");
  const [pwd, setpwd] = useState("");
  const [ruser, setruser] = useState(true);
  const user = props.user;


  // checkUser Function
  function checkuser() {
    const founduser = user.find(
      (item) => item.username === username && item.password === pwd
    );

    if (founduser) {
      console.log("Login successful");
      setruser(true);
      Navigate("/landing",{state:{user:username}})
    } else {
      console.log("Login failed");
      setruser(false);
    }
  }
  // Username input function
  function handleusername(event) {
    setusername(event.target.value);
  }
  // pwd input function
  function handlepwd(event) {
    setpwd(event.target.value);
  }
  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-80">
        <h1 className="text-3xl font-semibold text-center">Welcome Back</h1>
        {ruser ? (
          <p className="text-center text-gray-600 text-sm">Login to continue</p>
        ) : (
          <p className="text-center text-red-500 text-sm">
            Please Signup Before Login
          </p>
        )}

        <div className="flex flex-col gap-3 mt-6">
          <input
            type="text"
            placeholder="Username"
            className="p-2 border rounded-md focus:outline-none focus:border-purple-500"
            onChange={handleusername}
            value={username}
          />
          <input
            onChange={handlepwd}
            value={pwd}
            type="password"
            placeholder="Password"
            className="p-2 border rounded-md focus:outline-none focus:border-purple-500"
          />
          {/* Login Button */}
          <button
            onClick={checkuser}
            className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-md transition"
          >
            Login
          </button>

          <p className="text-sm text-center">
            Don't have an account?{" "}
            <Link to="/signup" className="text-purple-600 underline">
              Signup
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
