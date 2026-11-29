import './App.css'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
import Homepage from  './pages/Homepage'
import Vlogs from './pages/Vlogs'

function App() {
  return (
    <div>
        {/* <Homepage esteLogat={false}/> */}
        <Vlogs esteLogat={true}></Vlogs>
    </div>
  )
}

export default App
