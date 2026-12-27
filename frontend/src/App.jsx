import {Routes, Route} from 'react-router-dom';
import PasswordReset from './pages/PasswordReset';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import VerifyEmail from './pages/VerifyEmail';
import Profile from './pages/Profile';
import Verification from './pages/Verification';
import AppNavbar from './components/AppNavbar';
import VerificationError from './pages/VerificationError';

function App() {
  return (
     <>
     <AppNavbar/>
     <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/register' element={<SignUp/>}/>
      <Route path='/register/verify' element={<VerifyEmail/>}/>
      <Route path='/register/verify/expiry' element={<Verification/>}/>
      <Route path='/register/error' element={<VerificationError/>}/>
      <Route path='/reset-password' element={<PasswordReset/>}/>
      <Route path='/profile' element={<Profile/>}/>
     </Routes>
     </>
  )
}

export default App