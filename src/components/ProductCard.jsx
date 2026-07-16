import useCart from "../hooks/useCart";
import { Link } from "react-router-dom";

function ProductCard({product}){

const {addToCart} = useCart();

return(
<div className="card">
<Link to={`/product/${product.id}`}>
<img 
      src={product.image} 
      alt={product.title}
 />

<h3>
  {product.title}
</h3>
</Link>
  <h2>₹ {(product.price * 85).toFixed(0)}</h2>
<button 
    onClick={()=>addToCart(product)}
>
Add to Cart
</button>

</div>
)}

export default ProductCard;