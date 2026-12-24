import { BrowserRouter, Routes, Route} from "react-router"
import Login from "./pages/sign-in/login"
import Reader from './pages/testmain/testmain.tsx'
// import Library from './pages/testmain/Library.tsx'
function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />}/>
        {/* <Route path="/library" element={<Library/>}/> */}
        <Route path="/reader" element={<Reader />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
