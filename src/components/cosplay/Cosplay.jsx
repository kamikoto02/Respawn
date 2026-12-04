import React from 'react';
import styles from './Cosplay.module.css'
import { motion } from "framer-motion";

const Cosplay = () => {
    return (
        <div id='cosplay' className={styles.wrapper}>
            <motion.div
                initial={{ opacity: 0, y: -200 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="p-6 bg-blue-500 text-white rounded-lg shadow-lg">
                <div className={styles.container}>
                    <h2 className={styles.title}>Respawn Cosplay – Kreativitet på sitt råeste!</h2>
                    <div className={styles.content}>
                        <p className={styles.subtitle}>Enten du er en erfaren cosplayer eller prøver deg for første gang, er Respawn Cosplay-konkurransen høydepunktet for alle som elsker kostymer, fantasy og håndverk!</p>
                        <p className={styles.info}>Her møtes skaperglede, lidenskap og kreativ galskap i en episk konkurranse på hovedscenen.
                            Vis frem ditt beste kostyme, inspirert av spill, anime, film eller egen fantasi – og imponer både publikum og dommere.
                        </p>
                        <div className={styles.categories}>
                            <h2>Kategorier:</h2>
                            <div className={styles.cards}>
                                <div className={styles.card}>
                                    <span>🏆</span>
                                    <h3>Best in Show</h3>
                                    <p>For den mest komplette, helhetlige opptredenen</p>
                                </div>
                                <div className={styles.card}>
                                    <span>🛠️</span>
                                    <h3>Craftsmanship Award</h3>
                                    <p>For håndverk, detaljer og teknikk</p>
                                </div>
                                <div className={styles.card}>
                                    <span>❤️</span>
                                    <h3>Publikumfavoritt</h3>
                                    <p>Stemmes frem live under showet</p>
                                </div>
                            </div>
                        </div>
                        <div className={styles.place_info}>
                            <p>🗓️ Tidspunkt: Lørdag kl. 16:00</p>
                            <p>📍 Sted: Hovedscenen</p>
                            <p>📝 Påmelding: Ved cosplay-standen innen lørdag kl. 14:00</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Cosplay;