import React from 'react';
import styles from './RespawnDetails.module.css';
import { motion } from "framer-motion";

const RespawnDetails = () => {
    return (
        <div id='events' className={styles.wrapper}>
            <motion.div
                initial={{ opacity: 0, y: 200 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="p-6 bg-blue-500 text-white rounded-lg shadow-lg"
            >
                <div className={styles.container}>
                    <h2 className={styles.title}>Hva skjer på Respawn?</h2>
                    <div className={styles.content}>
                        <div className={styles.card}>
                            <h3>Respawn Royale – Fortnite Showdown</h3>
                            <p>Bygg, skyt og outplay motstanderne i Respawns største Fortnite Battle Royale!</p>
                            <p>Solo og Duo-format – med kvalifisering på fredag og finale på lørdag kveld.</p>
                            <p>Showmatch med kjente streamere avslutter eventet, så gjør deg klar for Victory Royale!</p>
                            <p>Premier til topp 3 og egen “Most Creative Play” - pris.</p>

                        </div>
                        <div className={styles.card}>
                            <h3>Legends Clash – League of Legends</h3>
                            <p>Summoner’s Rift blir kampplass når Norges beste lag møtes for å kjempe om heder, ære og premiepotten!</p>
                            <p>Er du klar for å vise hvem som virkelig eier midlane?</p>
                            <p>Gruppespill fredag, sluttspill og finale på søndag.</p>
                            <p>Kampene kommenteres live av casterteamet på hovedscenen!</p>
                        </div>
                        <div className={styles.card}>
                            <h3>The Ancient Awakens – DOTA 2 Invitational</h3>
                            <p>Strategi, lagspill og intense kamper – DOTA 2-turneringen på Respawn Drammen samler både erfarne og ferske lag. </p>
                            <p>Delta i åpen kvalifisering, eller følg de beste lagene på storskjerm med live-kommentarer.</p>
                            <p>Vinnerlaget får eksklusiv Respawn-merch og en plass i neste års invitational.</p>
                        </div>
                        <div className={styles.card}>
                            <h3>Valorant: Spike Rush Showdown</h3>
                            <p>Test reflekser og presisjon i Valorant!</p>
                            <p>Formatet er kort og intenst – Spike Rush, best-of-3, raske runder og masse hype.</p>
                            <p>Perfekt for lag som vil vise skills uten å spille hele natta.</p>
                            <p>Beste spill øyeblikk vises på storskjermen gjennom helgen!</p>
                        </div>
                        <div className={styles.card}>
                            <h3>Indie Arcade – Oppdag morgendagens spill</h3>
                            <p>Bli blant de første til å teste nye, norske indie-prosjekter!</p>
                            <p>Utviklere fra hele landet viser frem prototyper, konsepter og ferdige spill – og du kan stemme frem publikumsfavoritten.</p>
                            <p>Kanskje du finner ditt nye favorittspill her!</p>
                        </div>
                        <div className={styles.card}>
                            <h3>Speedrun Arena</h3>
                            <p>Hvordan klarer noen å runde Super Mario 64 på under 2 timer?</p>
                            <p>Opplev det live! Kjente speedrunnere tar scenen og viser triks, glitches og ekstrem presisjon.</p>
                            <p>Publikum får velge hvilke spill som skal speedrunnes under helgen!</p>
                        </div>
                    </div>
                </div>

            </motion.div>
        </div>
    );
};

export default RespawnDetails;