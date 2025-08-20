
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './users/pages/Home'
import { useEffect, useState } from 'react'
import Preloader from './components/Preloader'
import Auth from './pages/Auth'
import AllBooks from './users/pages/AllBooks'
import ViewBook from './users/pages/ViewBook'
import Careers from './users/pages/Careers'
import Contact from './users/pages/Contact'
import Profile from './users/pages/Profile'
import Pnf from './pages/Pnf'
import AdminHome from './admin/pages/AdminHome'
import AdminBooks from './admin/pages/AdminBooks'
import AdminCareers from './admin/pages/AdminCareers'
import AdminSettings from './admin/pages/AdminSettings'
import PaymentError from './users/pages/PaymentError'
import PaymentSuccess from './users/pages/PaymentSuccess'

function App() {
  const [isLoading, setIsLoading] = useState(false)
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(true)
    }, 3000)
  }, [])

  return (
    <>

      <Routes>
        <Route path='/' element={isLoading ? <Home /> : <Preloader />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        <Route path='/allBooks' element={<AllBooks />} />
        <Route path='/viewBook/:id' element={<ViewBook />} />
        <Route path='/careers' element={<Careers />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/adminhome'element={<AdminHome/>}/>
        <Route path='/adminbooks'element={<AdminBooks/>}/>
        <Route path='/admincareers'element={<AdminCareers/>}/>
        <Route path='/adminsettings'element={<AdminSettings/>}/>
        <Route path='/paymentsuccess'element={<PaymentSuccess/>}/>
        <Route path='/paymenterror'element={<PaymentError/>}/>
        <Route path='*'element={<Pnf/>}/>
      </Routes>


    </>
  )
}

export default App
