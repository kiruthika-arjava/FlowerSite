import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import Page from "./Layout/Page";
import Page from "./Layout/Pages/Page"
// import Header from './Layout/Component/Header'
// import Footer from './Layout/Component/Footer'
// import AboutSection from './Layout/Component/AboutSection'
// import ContactSection from './Layout/Component/contactSection'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page/>
  </StrictMode>,
)
