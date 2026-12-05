import './App.css'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
import Homepage from  './pages/Homepage'
import Vlogs from './pages/Vlogs'
import Profile from './pages/Profile'

function App() {
  return (
    <div>
        {/* <Homepage esteLogat={false}/> */}
        <Vlogs esteLogat={true}></Vlogs>
        {/* <Profile esteLogat={true} paginaCurenta="profil"></Profile> */}
    </div>
  )
}

export default App
