import React, { useEffect } from 'react'
import Navbar from "./components/navbar.jsx"
import { Route , Routes , Navigate } from 'react-router-dom'
import Homepage from "./pages/homePage.jsx";
import Signpage from "./pages/signPage.jsx";
import Loginpage from "./pages/loginPage.jsx";
import Profilepage from "./pages/profilePage.jsx";
import Settingpage from "./pages/settingsPage.jsx";
import {Toaster} from 'react-hot-toast'

import { useAuthStore } from './store/useAuthStore.js';
import { useThemeStore } from './store/usethemeStore.js';
import{Loader} from "lucide-react"


 const App = () => {
  const{authuser , checkAuth , ischeckingAuth} = useAuthStore()
  const {theme}= useThemeStore()
  useEffect(()=>{
    checkAuth()
  },[checkAuth])

// console.log({authuser})

  if ( ischeckingAuth && !authuser)
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
    );

      return (


    <div data-theme={theme}>
      <Navbar/>

    <Routes>
      <Route path="/" element={authuser ? <Homepage/>:<Navigate to = "/login"/>}/>
        <Route path="/signup" element={!authuser ? <Signpage /> : <Navigate to="/" />} />
        <Route path="/login" element={!authuser ? <Loginpage /> : <Navigate to="/signup" />} />
        <Route path="/settings" element={<Settingpage />} />
        <Route path="/profile" element={authuser ? <Profilepage /> : <Navigate to="/login" />} />
    </Routes>
    <Toaster/>


    </div>
  )
}
export default App;
