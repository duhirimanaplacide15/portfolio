import styles from './App.module.css';

import Navbar from './component/navbar/navbar';
import Home from './component/home/home';
import About from './component/about/about';
import Service from './component/service/service';
import Skills from './component/skills/skills';
import Footer from './component/footer/footer';
import Footend from './component/footerend/footend';

function App(){

  return(
    <div className={styles.container}>
     {/* <Navbar/> */}
  
     <Home/>
     <About/>
     <Service/>
     <Skills/>
     <Footer/>
     <Footend/>
    </div>
  )
}

export default App;