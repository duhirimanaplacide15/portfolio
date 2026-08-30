
import styles from './home.module.css';

import Navbar from '../navbar/navbar';

function Home(){
    

    return(
        <div className={styles.homecontainer}>
           <Navbar/>
        
        <div className={styles.container}>

            <div className={styles.words}>
              <p className={styles.p2}>hello I'm</p>

              <div className={styles.name}>
                <h2>Placide Carter</h2>
                <p>Full Stack Developer</p>
              </div>

              <div className={styles.subwords}>
               <p>I build exceptional digital experiences for businesses</p>
                <p> in Rwanda and around the world</p>
              </div>

              <div className={styles.button}>
                <button className={styles.button1}>View My Work ➜</button>
                <button>✉ Contact Me</button>
              </div>
               
               <p className={styles.p1}>Trusted by companies in Rwanda </p>

               <div className={styles.company}>
                <img src="src/assets/shopify.svg" alt="shopify" />
                <img src="src/assets/google.svg" alt="google" />
                <img src="src/assets/airbnb.svg" alt="airbnb" />
                <img src="src/assets/microsoft.svg" alt="microsoft" />
               </div>

            </div>
           
           <div className={styles.image}>  
            {/* image of the placide */}
           </div>
        </div>

        </div>
    )
}

export default Home;