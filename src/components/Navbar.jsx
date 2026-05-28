import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import NavDrawer from './NavDrawer';

export default function Navbar() {
    const { lang, setLang } = useLanguage();
    const [drawerOpen, setDrawerOpen] = useState(false);

    const toggleDrawer = () => setDrawerOpen(prev => !prev);
    const closeDrawer = () => setDrawerOpen(false);

    const getLangLabel = () => {
        switch (lang) {
            case 'cs': return 'Česky ▼';
            case 'sk': return 'Slovensky ▼';
            default: return 'English ▼';
        }
    };

    return (
        <>
            <header className="navbar">
                <div className="navbar-logo">
                    <Link to="/">
                        <img src='/assets/images/vlText.png' alt="Vida Luna" className="nameLogo" />
                    </Link>
                </div>
                <div className="navbar-right">
                    {/* Language dropdown */}
                    <div className="lang-dropdown">
                        <button className="lang-dropdown-trigger">
                            {getLangLabel()}
                        </button>
                        <div className="lang-dropdown-menu">
                            <button onClick={() => setLang('en')} className={lang === 'en' ? 'active' : ''}>
                                English
                            </button>
                            <button onClick={() => setLang('cs')} className={lang === 'cs' ? 'active' : ''}>
                                Česky
                            </button>
                            <button onClick={() => setLang('sk')} className={lang === 'sk' ? 'active' : ''}>
                                Slovensky
                            </button>
                        </div>
                    </div>

                    <button className="menu-toggle" onClick={toggleDrawer}>
                        <img
                            src={drawerOpen ? '' : "/assets/images/vlLogo.png"}
                            alt="Menu"
                            className="menu-icon"
                        />
                    </button>
                </div>
            </header>
            <NavDrawer isOpen={drawerOpen} onClose={closeDrawer} />
        </>
    );
}