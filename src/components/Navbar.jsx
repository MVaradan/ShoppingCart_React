import {Link} from "react-router-dom";
import useCart from "../hooks/useCart";

function Navbar(){

const {cart}=useCart();

return(
<nav className="navbar">
<Link to="/">
Shopping Store
</Link>

<Link to="/cart">
🛒 Cart ({cart.length})
</Link>

</nav>
)
}

export default Navbar;