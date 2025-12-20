import './Sidebar.css';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../Images/RAVEN LOGO WHITE.png';
import { FaHome, FaChartBar, FaBook, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

function Sidebar() {
    const location = useLocation();

    return ( 
        <nav className="sidebar">
            <img src={logo} alt="RAVEN" />
            <p className='subt'>Tagum City, Davao Region</p>
            <br />
            <div className="menu">
                <h3>MENU</h3>
                <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
                <FaHome className="icon" />Home
                </Link>
                <Link to="/charts" className={location.pathname === '/charts' ? 'active' : ''}>
                <FaChartBar className="icon" />Charts
                </Link>
                <Link to="/rabed" className={location.pathname === '/rabed' ? 'active' : ''}>
                <FaBook className="icon" />RabEd
                </Link>
            </div>
            <div className="hotlines">
                <h3>ABTC HOTLINES</h3>
                <h4>CITY HEALTH OFFICE</h4>
                <div className="cho-info">
                    <p><FaPhone className="icon" />0912 193 3955</p>
                    <p><FaPhone className="icon" />0923 345 8565</p>
                    <p><FaPhone className="icon" />084 216 2834</p>
                    <p><FaEnvelope className="icon" />chotagumhepo@gmail.com</p>
                    <p><FaMapMarkerAlt className="icon" />Mabini St., Corner Ernesto Punsalan St., Magugpo South, Tagum City, Philippines</p>
                </div>
            </div>
        </nav>
    );
}

export default Sidebar;
