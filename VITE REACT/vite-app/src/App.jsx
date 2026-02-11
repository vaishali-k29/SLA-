import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import Profile from "./components/Profile";
import About from "./components/About";
import Calculator from "./Calc/Calculator";
import LoginForm from "./components/LoginForm";
import ReducerHook from "./Reducer/ReducerHook";
import ReducerTraffic from "./Reducer/ReducerTraffic";
import ToggleText from "./practice/ToggleText";
import CharacterCounter from "./practice/CharacterCounter";
import HideShow from "./practice/HideShow";
import BackgroundColor from "./practice/BackgroundColor";
import LoginValidation from "./practice/LoginValidation";
import DisableBtn from "./practice/DisableBtn";
import Counter from "./practice/Counter";
import AddtoCart from "./practice/AddtoCart";



function App() {
  return (
    // <BrowserRouter>
      
    //   <Routes>
    //     <Route path="/" element={<Login/>} />
    //     <Route path="/profile" element={<Profile/>} />
    //     <Route path="/about" element={<About/>} />
    //   </Routes>
      
    // </BrowserRouter>
  
   <BackgroundColor/>



   
  );
}

export default App;
