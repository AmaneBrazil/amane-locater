import { LuGithub, LuLinkedin, LuGlobe } from "react-icons/lu";

import './Header.css';

function Header() {

    return (
        <header className='header'>
            <section>
                <h1>Amane Locater</h1>
                <p>
                    Feito por &nbsp;
                    <a href='https://amanetechstorm.com.br' rel="noopener" target='_blank'>
                        Amane Techstorm
                    </a>
                </p>
            </section>
            
            <section className="header-links">
                <a href='https://github.com/AmaneBrazil' rel="noopener" target='_blank'>
                    <LuGithub />
                </a>
                
                <a href='https://amanetechstorm.com.br' rel="noopener" target='_blank'>
                    <LuGlobe />
                </a>
                <a href='https://www.linkedin.com/in/amane-lenz' rel="noopener" target='_blank'>
                    <LuLinkedin />
                </a>
            </section>
        </header>
    );
}

export default Header;
