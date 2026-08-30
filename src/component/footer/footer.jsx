
import styles from './footer.module.css';


function Footer(){

    return(
        <div className={styles.maincontainer}>
            {/* image here */}
            <div className={styles.container}>
               <h2>Let's Work Together</h2>

               <p>Have a project in mind? I'd love to hear about it.</p>
               <p>Let's create something amazing together.</p>

               <button>Get in Touch➜</button>
            </div>
        </div>
    )
}

export default Footer;