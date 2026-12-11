import { Route, Routes } from "react-router"
import { ToastContainer } from "react-toastify"
import Home from "./pages/Home"
import Todos from "./pages/Todos"
import Header from "./components/Header"
import TodoProvider from "./context/TodoProvider"


function App() {


  return (

    <>

        <Header/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todos" element={
            <TodoProvider>
              <Todos/>
            </TodoProvider>
            } 
            />

        </Routes>

      <ToastContainer position="top-center" />

    </>
  )
}

export default App
