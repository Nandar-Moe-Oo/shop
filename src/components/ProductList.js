import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ProductList.css';

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Sample product data
    const sampleProducts = [
      {
        id: 1,
        name: "Classic T-Shirt",
        price: 19.99,
        image: "https://via.placeholder.com/300x400?text=T-Shirt",
        description: "Comfortable cotton t-shirt available in multiple colors."
      },
      {
        id: 2,
        name: "Denim Jeans",
        price: 49.99,
        image: "https://via.placeholder.com/300x400?text=Jeans",
        description: "Stylish denim jeans with a perfect fit."
      },
      {
        id: 3,
        name: "Summer Dress",
        price: 39.99,
        image: "https://via.placeholder.com/300x400?text=Dress",
        description: "Light and breezy summer dress for warm days."
      },
      {
        id: 4,
        name: "Hoodie",
        price: 34.99,
        image: "https://via.placeholder.com/300x400?text=Hoodie",
        description: "Warm and cozy hoodie for cold weather."
      },
      {
        id: 5,
        name: "Leather Jacket",
        price: 89.99,
        image: "https://via.placeholder.com/300x400?text=Jacket",
        description: "Genuine leather jacket with a modern design."
      },
      {
        id: 6,
        name: "Casual Shorts",
        price: 24.99,
        image: "https://via.placeholder.com/300x400?text=Shorts",
        description: "Comfortable shorts for everyday wear."
      }
    ];
    setProducts(sampleProducts);
  }, []);

  return (
    <div className="container">
      <h1 className="text-center mb-3">Our Collection</h1>
      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-price">${product.price.toFixed(2)}</p>
              <Link to={`/product/${product.id}`} className="btn">View Details</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;