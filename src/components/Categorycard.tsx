import { Link } from "react-router-dom";

interface props {
    name: string
}

const CategoryCard = ({ name }: props) => {
    return (
        <div style={Styles.card}>
            <Link to={`/products/${name}`} style={Styles.link}>
                <h2 style={Styles.title}>{name.toLocaleUpperCase()}</h2>
                <h5> ver productos de la categoria </h5>
            </Link>
        </div>
    )
};

const Styles: Record<string, React.CSSProperties> = {
    card: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",  
        padding: "20px",
        backgroundColor: "#1d1818",
        color: "#ffffff",
        borderRadius: "13px",
        boxShadow: "0 4px 8px rgba(236, 224, 224, 0.2)",
    },
    link: {
        textDecoration: "none",
        color: "inherit",
    },
    title: {
        marginBottom: "11px",
        color: "#ffffff"
        
    }
};

export default CategoryCard;

