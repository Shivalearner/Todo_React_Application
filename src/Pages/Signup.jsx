import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function Signup(props) {
  // State Variables
  const Navigate = useNavigate();
  const [username, setusername] = useState("");
  const [pwd, setpwd] = useState("");
  const [confirmpwd, setconfirmpwd] = useState("");
  const user = props.user;
  const setuser = props.setuser;

  // username input function
  function handleusername(event) {
    setusername(event.target.value);
  }
  function handlepwd(event) {
    setpwd(event.target.value);
  }
  function handleconfirmpwd(event) {
    setconfirmpwd(event.target.value);
  }
  function adduser() {
    // add new users to userArr
    setuser([...user, { username: username, password: pwd }]);

    // alert when password does not match
    if (pwd !== confirmpwd) {
      alert("Password do not match!");
      return;
    }
    // Check if username already exist
    const existing = user.find((u) => u.username === username);
    if (existing) {
      alert("Username already exists!");
      return;
    }

    // reset input fields
    setusername("");
    setpwd("");
    setconfirmpwd("");

    Navigate("/");
  }

  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-80">
        <h1 className="text-3xl font-semibold text-center">Create Account</h1>
        <p className="text-center text-gray-600 text-sm">Signup Here</p>

        <div className="flex flex-col gap-3 mt-6">
          <input
            onChange={handleusername}
            value={username}
            type="text"
            placeholder="Username"
            className="p-2 border rounded-md focus:outline-none focus:border-yellow-500"
          />
          <input
            onChange={handlepwd}
            value={pwd}
            type="password"
            placeholder="Password"
            className="p-2 border rounded-md focus:outline-none focus:border-yellow-500"
          />
          <input
            onChange={handleconfirmpwd}
            value={confirmpwd}
            type="password"
            placeholder="Confirm Password"
            className="p-2 border rounded-md focus:outline-none focus:border-yellow-500"
          />

          <button
            onClick={adduser}
            className="bg-yellow-500 hover:bg-yellow-600 text-black p-2 rounded-md transition"
          >
            Signup
          </button>

          <p className="text-sm text-center">
            Already have an account?{" "}
            <Link to="/" className="text-yellow-600 underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
