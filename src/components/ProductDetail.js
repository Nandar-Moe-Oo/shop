import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProductDetail.css';

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { id } = useParams();

  useEffect(() => {
    // Sample product data
    const sampleProducts = [
      {
        id: 1,
        name: "Classic T-Shirt",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        description: "Comfortable cotton t-shirt available in multiple colors.",
        details: "Made from 100% premium cotton, this classic t-shirt offers both comfort and style. Perfect for casual wear or as a base layer in cooler weather. Available in sizes S, M, L, XL, and XXL.",
        colors: ["White", "Black", "Blue", "Red", "Gray"],
        sizes: ["S", "M", "L", "XL", "XXL"]
      },
      {
        id: 2,
        name: "Denim Jeans",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1542271021-f7f649a8b597?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        description: "Stylish denim jeans with a perfect fit.",
        details: "Our classic denim jeans are designed for both comfort and style. Made from high-quality denim with a touch of stretch for the perfect fit. Features a classic five-pocket design and button closure.",
        colors: ["Blue", "Black", "Gray"],
        sizes: ["28", "30", "32", "34", "36", "38"]
      },
      {
        id: 3,
        name: "Summer Dress",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1595769891171-36c4ab8a8a6c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        description: "Light and breezy summer dress for warm days.",
        details: "This beautiful summer dress is made from lightweight, breathable fabric perfect for hot days. Features a flattering A-line silhouette and adjustable straps. Available in multiple vibrant colors.",
        colors: ["Yellow", "Blue", "Pink", "Green"],
        sizes: ["XS", "S", "M", "L", "XL"]
      },
      {
        id: 4,
        name: "Hoodie",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        description: "Warm and cozy hoodie for cold weather.",
        details: "Stay warm and comfortable in our premium hoodie. Made from a soft cotton-polyester blend with a fleece lining. Features a spacious front pocket and adjustable hood.",
        colors: ["Black", "Gray", "Navy", "Red"],
        sizes: ["S", "M", "L", "XL", "XXL"]
      },
      {
        id: 5,
        name: "Leather Jacket",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        description: "Genuine leather jacket with a modern design.",
        details: "Crafted from genuine leather, this jacket combines classic style with modern design. Features multiple pockets, a zippered front, and adjustable cuffs. A timeless addition to any wardrobe.",
        colors: ["Black", "Brown"],
        sizes: ["S", "M", "L", "XL", "XXL"]
      },
      {
        id: 6,
        name: "Casual Shorts",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        description: "Comfortable shorts for everyday wear.",
        details: "These casual shorts are perfect for warm weather activities. Made from lightweight, breathable fabric with an adjustable waistband. Features multiple pockets for convenience.",
        colors: ["Khaki", "Navy", "Black", "Gray"],
        sizes: ["28", "30", "32", "34", "36"]
      }
    ];
    
    // Find the product with matching id
    const foundProduct = sampleProducts.find(p => p.id === parseInt(id));
    setProduct(foundProduct);
  }, [id]);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setQuantity(value);
    }
  };

  const addToCart = () => {
    alert(`Added ${quantity} ${product.name}(s) to cart!`);
    // In a real app, this would update the cart state
  };

  if (!product) {
    return <div className="container text-center mt-3">Loading product...</div>;
  }

  return (
    <div className="container">
      <div className="product-detail">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <p className="product-detail-price">${product.price.toFixed(2)}</p>
          <p className="product-detail-description">{product.description}</p>
          <p className="product-detail-details">{product.details}</p>
          
          <div className="product-options">
            <div className="color-options">
              <h3>Colors:</h3>
              <div className="color-list">
                {product.colors.map((color, index) => (
                  <span key={index} className="color-option">{color}</span>
                ))}
              </div>
            </div>
            
            <div className="size-options">
              <h3>Sizes:</h3>
              <div className="size-list">
                {product.sizes.map((size, index) => (
                  <span key={index} className="size-option">{size}</span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="product-purchase">
            <div className="quantity-selector">
              <label htmlFor="quantity">Quantity:</label>
              <input 
                type="number" 
                id="quantity" 
                value={quantity} 
                onChange={handleQuantityChange} 
                min="1"
              />
            </div>
            
            <div className="purchase-buttons">
              <button className="btn" onClick={addToCart}>Add to Cart</button>
              <Link to="/" className="btn btn-secondary">Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;