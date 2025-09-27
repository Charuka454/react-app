// pages/Products.jsx
import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  { id:1, name:"Workstation PC", price:1999, image:"https://via.placeholder.com/200x150" },
  { id:2, name:"Gaming Mouse", price:59, image:"https://via.placeholder.com/200x150" },
  // add more...
];

const Products = () => (
  <main>
    <h1>All Products</h1>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:"20px"}}>
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  </main>
);

export default Products;