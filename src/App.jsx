import Page from './components/LandingPage.jsx'
import Footer from './components/Footer.jsx'
import Slider from "./components/Slider.jsx";

import './App.css'

function App() {
  return (
    <>
   
    <Page></Page>
    <main id="site-content">
      <Slider></Slider>
      <Footer></Footer>
      {/* <handleExplore></handleExplore> */}
    </main>
    </>
  )
}

export default App
