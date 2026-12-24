import { BrowserRouter, Routes, Route} from "react-router"
import Login from "./pages/sign-in/login"
function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />}/>
        {/* New route here */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
