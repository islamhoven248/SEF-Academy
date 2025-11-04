import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Suspense,lazy } from 'react'

import Header from './components/Header'
import Footer from './components/Footer'
import ScrollWindow from './assets/assets/scrollWindow'
import ScrollToTopButton from './assets/assets/ScrollToUpBotton'

const Home =lazy(()=>import ('./Pages/Home'))
const ContactUs =lazy(()=>import ('./Pages/Contact'))
const AboutUs =lazy(()=>import ('./Pages/AboutUs'))
const SignUp =lazy(()=>import ('./components/Auth/SignUp'))
const SignIn =lazy(()=>import ('./components/Auth/SignIn'))
const UserResults =lazy(()=>import ('./components/User/UserResults'))


  
function App() {
  return (


   <Router>
    <ScrollWindow />
    <Header/>
    

  <div className="main-content">
    <Suspense
  fallback={
    <div className="loader-overlay">
      <div className="spinner-border text-warning" style={{ width: '3rem', height: '3rem' }}></div>
    </div>
  }
>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<AboutUs/>} />
      <Route path="/contact" element={<ContactUs/>} />
      <Route path="/signup" element={<SignUp/>} />
  <Route path="/login" element={<SignIn />} />
  <Route path="/results" element={<UserResults />} />
    </Routes>
    </Suspense>
  </div>
  <Footer />
  <ScrollToTopButton/>
</Router>



  );
}

export default App;