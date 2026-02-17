import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    API.get(`/products/${id}`)
      .then(res => setProduct(res.data));
  }, [id]);

  return (
    <div>
      <h2>{product.name}</h2>
      <img src={product.image} alt="" width="200" />
      <p>{product.description}</p>
      <h3>₹{product.price}</h3>
    </div>
  );
}

export default ProductDetails;
