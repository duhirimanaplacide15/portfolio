
import styles from './navbar.module.css' ;


function Navbar(){

    return(
        <div className={styles.maincontainer}>

            <div className={styles.container1}>
              
               <div className={styles.name}>
                <h2 className={styles.name1}>Placide</h2>
                <h2 className={styles.name2}>Carter</h2>
               </div>
              
              <h2 className={styles.name3}>FULL STACK DEVELOPER</h2>
            </div>

     <div className={styles.container2}>
         <a href="#home">Home</a>
         <a href="#about">About</a>
         <a href="#servise">Services</a>
         <a href="#project">Projects</a>
         <a href="#blog">Blog</a>
         <a href="#contact">Contact</a>
         
          <button>Hire Me</button>
         </div>

        </div>
    )
}

export default Navbar;