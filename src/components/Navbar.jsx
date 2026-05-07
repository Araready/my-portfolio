import { Link, useLocation, useNavigate } from 'react-router-dom'

 const navLinks = [
    { label: 'Home',  path: '/'},
    { label: 'Resume',  path: '/resume' },
    { label: 'Moments',  path: '/moments'}
 ];


 export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();

      function scrollToContact() {
    if (location.pathname === '/') {
      // already on home — just scroll
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    } else {
      // navigate to home first, then scroll after a short delay
      navigate('/');
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }, 300);  // 300ms gives React time to render the home page first
        }
    }
    return (
        <nav className="navbar">
            <Link to="/" className="nav-logo">
                <img src="ARALogoMainTrans.png" alt="Logo" className="nav-logo-img" />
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
            
                <button onClick={scrollToContact} className="nav-connect-btn">
                    Let's Connect
                </button>
            </div>
        </nav>

        
    );
 }