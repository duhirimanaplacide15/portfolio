import styles from './footend.module.css' ;

function Footend(){

    return(
        <div className={styles.container}>
            <div className={styles.name}>
             <div className={styles.sub}><h2>Placide</h2> <h2 className={styles.h2}>Carter</h2></div>
             <p>Full Stack Developer</p>
            </div>
             
            <div className={styles.reserve}>
                <p>© 2026 Placide Carter.All rights reserved.</p>
            </div>

            <div className={styles.image}>
            <div className={styles.image1}><img src="src/assets/linkedin.svg" alt=""  /></div>
            <div className={styles.image1}><img src="src/assets/instagram.svg" alt="" /></div>
            </div>
        </div>
    )
}

export default Footend;