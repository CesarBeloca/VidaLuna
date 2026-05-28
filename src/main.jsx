import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { CartProvider } from './CartContext'
import { LanguageProvider } from './LanguageContext';
import {MenuProvider} from "./contexts/MenuContext.jsx";
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <MenuProvider>
                <LanguageProvider>
                    <CartProvider>
                        <App />
                    </CartProvider>
                </LanguageProvider>
            </MenuProvider>
        </BrowserRouter>
    </React.StrictMode>
);