import { useState } from 'react'
import firebase from 'firebase/compat/app'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Content from './content'
import Cart from './cart'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Practice from './dash'
import Nav from './nav'
import Sign from './signup'
import Product from './product'

function App() {
const [mood, setmood] = useState(false);
  return (
   <>
<BrowserRouter>
<Nav setmood={setmood} />
<Content mood={mood} setmood={setmood}/>



</BrowserRouter>
    </>
   
  )
}

export default App
