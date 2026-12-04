import React from 'react';
import styles from './VR.module.css';
import img from '../../img/VR/Rectangle 9.png';

const Vr = () => {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.info}>
                    <h2>Opplev gaming på en helt ny måte!</h2>
                    <p>Ta steget inn i den virtuelle verdenen og prøv moderne VR-teknologi. Utforsk spennende spill, realistiske simuleringer og interaktive opplevelser som gir deg følelsen av å være midt i handlingen. Enten du er nybegynner eller erfaren gamer, gir VR-sonen deg en unik mulighet til å oppleve fremtidens gaming på nært hold.</p>
                </div>
                <img src={img} alt="img"/>
            </div>
        </div>
    );
};

export default Vr;