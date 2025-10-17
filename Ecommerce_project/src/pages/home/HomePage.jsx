import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../../components/Header";
import { ProductsGrid } from "./ProductsGrid";
import "./HomePage.css";

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);

  /*useEffect = lets us control when some code runs */
  useEffect(() => {
    /*when we use Asynce await with useEffect we need to make a new function we cant use async with the function of useEffect */
    /*Async Await = lets us write asynchronous code like normal code */
    /*axios.get is similar to fetch but better, axios is a cleaner way to make requests to the backend and we use npm install axios@version*/
    const getHomeData = async () => {
      const response = await axios.get("/api/products");
      setProducts(response.data);
    };
    getHomeData();
  }, []);

  return (
    <>
      <title>Ecommerce Project</title>
      <Header cart={cart} />
      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}
