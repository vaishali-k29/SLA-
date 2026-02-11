import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ToggleText from './components/ToggleText'
import CharacterCounter from './components/CharacterCounter'
import HideShow from './components/HideShow'
import ChangeBgColor from './components/ChangeBgColor'
import LoginValidation from './components/LoginValidation'
import DisableBtn from './components/DisableBtn'
import Counter from './components/Counter'
import Login from './pages/Login'
import Home from './pages/Home'
import About from './pages/About'
import{BrowserRouter,Routes,Route} from 'react-router-dom'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <ToggleText/> */}
      {/* <CharacterCounter/> */}
      {/* <HideShow/> */}
      {/* <ChangeBgColor/> */}
      {/* <LoginValidation/> */}
      {/* <DisableBtn/> */}
      {/* <Counter/> */}

      <BrowserRouter>
        <Routes>
            <Route path='/' element={<Login/>}/>
            <Route path='/Home' element={<Home/>}/>
            <Route path='/About' element={<About/>}/>
        </Routes>
      </BrowserRouter>
     
    </>
  )
}

export default App
