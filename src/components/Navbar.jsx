import { Link, useLocation } from 'react-router-dom'

 const navLinks = [
    { label: 'About',  path: '/'},
    { label: 'Resume',  path: '/resume' },
    { label: 'Moments',  path: '/moments'}
 ];

 export default function Navbar() {
    const location = useLocation();

    return (
        <nav className="navbar">
            <Link to="/" className="nav-logo">
                AA.
            </Link>

            {/*Navigation Links */}
            <div className="nav-links">
                {navLinks.map((link, index) => (
                    <Link
                        key={index}
                        to={link.path}
                        className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                    >
                        {link.label}

                    </Link>
                ))}
            </div>
        </nav>

        
    )
 }