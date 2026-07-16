import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // Search + Category Filter

  const filteredProducts = products.filter(product => {
    const matchSearch =
      product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "all" ||
      product.category === category;
    return matchSearch && matchCategory;
  });

  // Sorting
  const sortedProducts = [...filteredProducts];
  if(sort === "low"){
    sortedProducts.sort(
      (a,b) => a.price - b.price
    );
  }
  if(sort === "high"){
    sortedProducts.sort(
      (a,b) => b.price - a.price
    );
  }

  return (
    <div className="app">
      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e)=>setCategory(e.target.value)}
        >

          <option value="all">
            All Categories
          </option>

          <option value="electronics">
            Electronics
          </option>

          <option value="jewelery">
            Jewellery
          </option>

          <option value="men's clothing">
            Men's Clothing
          </option>

          <option value="women's clothing">
            Women's Clothing
          </option>
        </select>

        <select
          value={sort}
          onChange={(e)=>setSort(e.target.value)}
        >

          <option value="">
            Sort By
          </option>

          <option value="low">
            Price Low → High
          </option>

          <option value="high">
            Price High → Low
          </option>
        </select>
      </div>

      <div className="product-container">
        {
          sortedProducts.map(product=>(
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        }
      </div>
    </div>
  );
}

export default Home;