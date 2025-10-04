import {BrowserRouter, Routes, Route} from "react-router-dom"
import NotFound from "./Pages/Notfound"
import Home from "./Pages/Home"
import {Toaster} from "./components/ui/toaster.jsx"

function App() {
 
  return (
    <>
    <Toaster />
    <BrowserRouter>
    <Routes>
      <Route index element={< Home />}/>
      <Route path="*" element={<NotFound />}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
