import React from 'react';
import img from '../../img/banner/Mask group.png';
import styles from './Banner.module.css';

const Banner = () => {
    return (
        <div className={styles.banner}>
            <div className={styles.content}>
                <h2 className={styles.title}>Respawn Drammen 2026</h2>
                <h3 className={styles.subtitle}>Respawn • Restart • Dominate</h3>
                <p className={styles.description}>Bli med på Drammens største gaming-arrangement! Opplev turneringer, VR, cosplay, retrospill og mye mer gjennom en helg fylt med action og moro.</p>
                <div className={styles.btns}>
                    <button>Kjøp billeter</button>
                    <button>Meld deg</button>
                </div>
            </div>
            <img src={img} alt="image"/>
        </div>
    );
};

export default Banner;