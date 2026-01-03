import { Link } from "react-router-dom"
import Styles from './Navbar.module.css'

function Navbar(){
    return(
        <nav className={Styles.navbar}>
            <Link className={Styles.link} to="/">Login</Link>
            <Link className={Styles.link} to="/signUp">Sign Up</Link>
        </nav>
    );
}

export default Navbar