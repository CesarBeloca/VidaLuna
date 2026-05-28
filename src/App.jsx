import {Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import NavDrawer from './components/NavDrawer';
import Home from './components/Hero.jsx';
import About from './components/About';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import OrderConfirmation from './components/OrderConfirmation';
import ProductsPage from './components/ProductsPage';
import ProductDetail from './components/ProductDetail';
import IngredientsList from './components/IngredientsList';
import IngredientPage from './components/IngredientPage';
import './styles.css';
import Hero from "./components/Hero.jsx";

export default function App() {
    return (<div className="app">
            <Navbar/>
            <NavDrawer/>
            <main>
                <Routes>
                    <Route path="/" element={<Hero/>}/>
                    <Route path="/about" element={<About/>}/>
                    <Route path="/cart" element={<Cart/>}/>
                    <Route path="/checkout" element={<Checkout/>}/>
                    <Route path="/order/:token" element={<OrderConfirmation/>}/>
                    <Route path="/products" element={<ProductsPage/>}/>
                    <Route path="/product/:slug" element={<ProductDetail />} />
                    <Route path="/ingredients" element={<IngredientsList />} />
                    <Route path="/ingredient/:slug" element={<IngredientPage />} />
                </Routes>
            </main>
        </div>);
}