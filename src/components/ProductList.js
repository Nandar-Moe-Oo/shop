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
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        description: "Comfortable cotton t-shirt available in multiple colors."
      },
      {
        id: 2,
        name: "Denim Jeans",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1542271021-f7f649a8b597?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        description: "Stylish denim jeans with a perfect fit."
      },
      {
        id: 3,
        name: "Summer Dress",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1595769891171-36c4ab8a8a6c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        description: "Light and breezy summer dress for warm days."
      },
      {
        id: 4,
        name: "Hoodie",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        description: "Warm and cozy hoodie for cold weather."
      },
      {
        id: 5,
        name: "Leather Jacket",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        description: "Genuine leather jacket with a modern design."
      },
      {
        id: 6,
        name: "Casual Shorts",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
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