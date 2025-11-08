import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup"
import Landing from "./Pages/Landing";


// Root

function App() {
  // users State variable
  const [user, setuser] = useState([
    {
      username: "Shiva",
      password: "123456",
    },
  ]);
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login user={user}  />} />
          <Route path="/signup" element={<Signup user={user} setuser={setuser} />} />
          <Route path="/landing" element={<Landing />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;


