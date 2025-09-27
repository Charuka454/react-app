// pages/Home.jsx
import React from "react";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";

const products = [
  { id:1, name:"Gaming Laptop", price:1299, image:"https://via.placeholder.com/200x150" },
  { id:2, name:"Desktop PC", price:899, image:"https://via.placeholder.com/200x150" },
  { id:3, name:"Mechanical Keyboard", price:99, image:"https://via.placeholder.com/200x150" },
];

const Home = () => (
  <>
    <Hero />
    <h2 style={{textAlign:"center"}}>Featured Products</h2>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:"20px",padding:"20px"}}>
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  </>
);

export default Home;