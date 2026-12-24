import { BrowserRouter, Routes, Route} from "react-router"
import Home from "./pages/sign-in/home"
function App() {
  
  return (
    <BrowserRouter>
     <nav>
      <Routes>
        <Route path="/" element={<Home />}/>
        {/* New route here */}
      </Routes>
      
     </nav>
    </BrowserRouter>
  )
}

export default App
