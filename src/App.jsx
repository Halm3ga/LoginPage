import { Routes, Route } from 'react-router-dom'
import SignUp from './components/SignUp.jsx'
import LoginPage from './components/LoginPage.jsx'
import Navbar from './components/Navbar.jsx'

function App(){
  return(
    <div>
      <Navbar/>

      <Routes>
        <Route path="/" element={<LoginPage/>} />
        <Route path="/signUp" element={<SignUp/>} />
      </Routes>
    </div>
  );
}

export default App