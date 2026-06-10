import { Link } from "react-router-dom";
import "../NavBar.css"

const NavBar = () => {
    return(
        <nav style={Styles.nav}>
            <h2 style={Styles.logo}>RANNIEL PIZZA</h2>
            <div style={Styles.links}>
                <Link to="/" style={Styles.link}>Inicio</Link>
                <Link to="/" style={Styles.link}>Dashboard</Link>
                <Link to="/" style={Styles.link}>Comidas</Link>
                <Link to="/" style={Styles.link}>Bebidas</Link>
            </div>
        </nav>
    );
}

const Styles: Record<string, React.CSSProperties> = {
    nav: {
        display:"flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding:"15px 30px",
        background: "",
        color: "#440404"
    },
    links: {
        display: "flex",
        gap:"15px"
    },
    link:{
        color:"#282bdd",
        textDecoration:"none",
        fontWeight:"bold"
    }    
};

export default NavBar;