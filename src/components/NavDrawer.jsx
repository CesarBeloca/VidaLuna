import {Link} from 'react-router-dom';

export default function NavDrawer({isOpen, onClose}) {
    return (<>
            {isOpen && <div className="drawer-backdrop" onClick={onClose}></div>}
            <div className={`drawer-panel ${isOpen ? 'open' : ''}`}>
                <button className="drawer-close" onClick={onClose}>
                    <img src="/assets/images/xHandwritten.png" alt="Close" className="close-icon"/>
                </button>
                <nav>
                    <ul>
                        <li><Link to="/about" onClick={onClose}>About</Link></li>
                        <li><Link to="/products" onClick={onClose}>Potions</Link></li>
                        <li><Link to="/events" onClick={onClose}>Events</Link></li>
                        <li><Link to="/free" onClick={onClose}>Free</Link></li>
                        <li><Link to="/blog" onClick={onClose}>Moon Notes</Link></li>
                        <li><Link to="/signup" onClick={onClose}>Sign Up</Link></li>
                    </ul>
                </nav>
            </div>
        </>);
}