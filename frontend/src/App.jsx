import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './App.css'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
import Homepage from  './pages/Homepage'
import Vlogs from './pages/Vlogs'
import Profile from './pages/Profile'
import Footer from './components/Footer'

function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Homepage esteLogat={false}></Homepage>}></Route>
              <Route path='/vlogs' element={<Vlogs esteLogat={true} paginaCurenta="search"></Vlogs>}></Route>
            <Route path='/profile' element={<Profile esteLogat={true} paginaCurenta="profil"></Profile>}></Route>
            <Route path='/login' element={<Signin></Signin>}></Route>
            <Route path='/register' element={<Signup></Signup>}></Route>
        </Routes>
        <Footer></Footer>
    </BrowserRouter>
  )
}

export default App
// {/* <Homepage esteLogat={false}/> */ }
// {/* <Vlogs esteLogat={true}></Vlogs> */ }
// {/* <Profile esteLogat={true} paginaCurenta="profil"></Profile> */ }
