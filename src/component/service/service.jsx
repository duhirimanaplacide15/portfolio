
import styles from './service.module.css';

function Service(){

    return(
        <div className={styles.servicecontainer}>
           <div className={styles.container}>
              <h3>MY SERVICES</h3>
              <h2>What I Can Do For You</h2>

              <div className={styles.card}>
                 
                 <div className={styles.card1}>
                    
                    <div className={styles.image}>
                    <img src="src/assets/tags.svg" alt="" />
                    <h3>Web Development</h3>
                    </div>
                    <div className={styles.paragraph}>
                        <p>Custom websites and web aplications
                            built with the latest technology.
                        </p>
                    </div>
                 </div>
                   
                    <div className={styles.card1}>
                    
                    <div className={styles.image}>
                    <img src="src/assets/smartphone.svg" alt="" />
                    <h3>Responsive Design</h3>
                    </div>
                    <div className={styles.paragraph}>
                        <p>Mobile-first designs that look great on all
                            devices and screen sizes.
                        </p>
                    </div>
                 </div>

                  <div className={styles.card1}>
                    
                    <div className={styles.image}>
                    <img src="src/assets/perfom.svg" alt="" />
                    <h3>Performance Optimization</h3>
                    </div>
                    <div className={styles.paragraph}>
                        <p>Improves websites speed and performance
                            for better SEO and user experience.
                        </p>
                    </div>
                 </div>
                 
                 
                  <div className={styles.card1}>
                    
                    <div className={styles.image}>
                    <img src="src/assets/clean.svg" alt="" />
                    <h3>Website Maintenance</h3>
                    </div>
                    <div className={styles.paragraph}>
                        <p>Ongoing support and maintanance to keep your
                            website running smoothly.
                        </p>
                    </div>
                 </div>
                 

              </div>
           </div>
        </div>
    )
}

export default Service;