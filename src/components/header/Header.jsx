import React from 'react';
import styles from './Header.module.css';
import logo from '../../img/header/image 2.png';

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <img src={logo} alt="logo"/>
                <div className={styles.navigation}>
                    <li><a href="#cosplay">Cosplay</a></li>
                    <li><a href="#events">Arragementer</a></li>
                </div>
            </div>
        </header>
    );
};

export default Header;