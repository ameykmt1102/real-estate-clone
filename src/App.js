import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Profile from "./Pages/Profile";
import SignIn from "./Pages/SignIn";
import SignUp from "./Pages/SignUp";
import ForgotPassword from "./Pages/ForgotPassword";
import Offers from "./Pages/Offers";
import Header from "./components/Header";
function App() {
  return (
   <>
   <Router>
      <Header/>
      <Routes>
        <Route path = "/" element = {<Home />}/>
        <Route path = "/profile" element = {<Profile />}/>
        <Route path = "/about" element = {<About />}/>
        <Route path = "/services" element = {<Services />}/>
        <Route path = "/sign-in" element = {<SignIn />}/>
        <Route path = "/sign-up" element = {<SignUp />}/>
        <Route path = "/forgot-password" element = {<ForgotPassword />}/>
        <Route path = "/offers" element = {<Offers />}/>

      </Routes>
   </Router>

   </>
  );
}

export default App;
