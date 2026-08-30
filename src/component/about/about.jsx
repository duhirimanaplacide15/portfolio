
import styles from './about.module.css';

function About(){

    return(
        <div className={styles.aboutcontainer}>
            
            <div className={styles.container1}>
             <h2>ABOUT ME</h2>

             <div className={styles.name1}>
              <h2>Building Solutions That</h2>
              <h2>Make an Impact</h2>
             </div>

             <div className={styles.name2}>
                <p>I'm apassionate Full Stack Developer based in Rwanda,Kigali.</p>
                   <p> I specialize in building scalable web applications using modern </p>
                   <p> technologies.With astrong eye for design and a love for </p>
                   <p> clean code,I help businesses bring their ideas to life. </p>

             </div>

            <div className={styles.icon}>
               <div className={styles.name3}>
                
                <div className={styles.icon1}><img src="src/assets/squere.svg" alt="" /><p>1+ Years of Experience</p></div>
                 <div className={styles.icon2}><img src="src/assets/audio-lines.svg" alt="" /><p>Available for freelance</p></div>
                 
               </div>

               <div className={styles.name4}>
               <div className={styles.icon1}><img src="src/assets/circle-check-big.svg" alt="" /><p>1+ Project Working on</p></div>
                 <div className={styles.icon2}><img src="src/assets/globe.svg" alt="" /><p>Clients Worldwide </p></div>
               </div>
              </div>
              
              <div className={styles.motive}>
                <p>Work Hard in Silence,Let Success Make the noise</p>
              </div>


            </div>



            <div className={styles.container2}>
                <div className={styles.card}>
                 
                 <div className={styles.location}>
                    <img src="src/assets/location.svg" alt="" />
                    <div className={styles.loc}><p>Location</p> <p>Kigali,Kinyinya</p></div>
                </div>
                 
                 <div className={styles.location}>
                    <img src="src/assets/email.svg" alt="" />
                    <div className={styles.loc}><p>Email</p> <p>placided96@gmail.com</p></div>
                </div>
                
                <div className={styles.location}>
                    <img src="src/assets/phone.svg" alt="" />
                    <div className={styles.loc}><p>Phone</p> <p>(+250)-796-824-019</p></div>
                </div>

                <div className={styles.location}>
                    <img src="src/assets/globe.svg" alt="" />
                    <div className={styles.loc}><p>Language</p> <p>English,Kinyarwanda</p></div>
                </div>
                
                </div>

            </div> 
        </div>
    )
}

export default About;