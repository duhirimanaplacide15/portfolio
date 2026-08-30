
import styles from './skills.module.css'

function Skills(){

    return(
        <div className={styles.skillcontainer}>
            <h2>SKILLS</h2>

            <div className={styles.container}>
               
               <div className={styles.skill1}>
                <img src="src/assets/css_old.svg" alt="" />
                <p>Css</p>
               </div>


               <div className={styles.skill1}>
                <img src="src/assets/github_light.svg" alt="" />
                <p>Github</p>
               </div>

               <div className={styles.skill1}>
                <img src="src/assets/html5.svg" alt="" />
                <p>Html</p>
               </div>

               <div className={styles.skill1}>
                <img src="src/assets/javascript.svg" alt="" />
                <p>Javascript</p>
               </div>

               <div className={styles.skill1}>
                <img src="src/assets/mongodb-icon-light.svg" alt="" />
                <p>MongoDB</p>
               </div>

               <div className={styles.skill1}>
                <img src="src/assets/mysql-icon-light.svg" alt="" />
                <p>Mysql</p>
               </div>

               <div className={styles.skill1}>
                <img src="src/assets/nodejs.svg" alt="" />
                <p>Node.js</p>
               </div>

               <div className={styles.skill1}>
                <img src="src/assets/react_light.svg" alt="" />
                <p>React</p>
               </div>

            </div>
        </div>
    )
}

export default Skills;