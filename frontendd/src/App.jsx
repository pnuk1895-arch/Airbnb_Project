import Signup from "./pages/Signup_Page/Signup.jsx"
import HomePage from "./pages/Home_Pages/HomePage.jsx"
import LoginPage from "./pages/Login_Page/LoginPage.jsx"
import AddHomePage from "./pages/AddHome_Page/AddHome_Page.jsx"
import HotelDetail from "./pages/HotelDetails/HotelDetail.jsx"
import { BrowserRouter,Routes,Route } from "react-router-dom"

const App = () => {
  return (

    <BrowserRouter>
    <Routes>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/signup" element={<Signup/>} />
      <Route path="/" element={<HomePage/>} />
      <Route path="/host" element={<AddHomePage/>}/>
      <Route path="/homeDetail" element={<HotelDetail/>}/>
    </Routes>

    </BrowserRouter>
      

  )
}

export default App



