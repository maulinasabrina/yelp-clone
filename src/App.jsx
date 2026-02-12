import { BrowserRouter, Router, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Footer from './component/Footer'
import Navbar from './component/header/Navbar'
import SearchBar from './component/header/SearchBar'
import About from './pages/About'

function App() {
  return (
    <BrowserRouter>
    
         <div className="min-h-screen m-0 flex justify-center bg-white ">
            <div className="scale-80 origin-top w-full border border-gray-300">
              <SearchBar />
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About/>} />
              </Routes>
              <Footer />
            </div>
          </div>   
     
    </BrowserRouter>
  );
}
   



export default App
