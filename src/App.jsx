import {Routes, Route} from "react-router";
import './App.css'
import Header from './components/header/Header';
import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage";
import SignInPage from "./pages/SignInPage";
import OrdersPage from "./pages/OrdersPage";
import Cart from "./pages/Cart";

function App() {


  return (
    <div>
      <Header/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/signin" element={<SignInPage/>}/>
        <Route path="/orders" element={<OrdersPage/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="*" element={<ErrorPage/>} />
        
      </Routes>

    </div>
    
  )
}

export default App;
