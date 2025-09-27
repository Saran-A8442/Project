import React from "react";
import { useSelector, useDispatch } from "react-redux";

const products = [
  {
    id: "dell-001",
    name: "dell",
    description: "Dell XPS 13 Laptop - Intel Core i7, 16GB RAM, 512GB SSD",
    price: 107000 // Approximately ₹1,07,000 for $1299
  },
  {
    id: "dell-002", 
    name: "dell",
    description: "Dell Inspiron 15 - Intel Core i5, 8GB RAM, 256GB SSD",
    price: 66000 // Approximately ₹66,000 for $799
  },
  {
    id: "hp-001",
    name: "hp",
    description: "HP Spectre x360 - Intel Core i7, 16GB RAM, 1TB SSD",
    price: 115000 // Approximately ₹1,15,000 for $1399
  },
  {
    id: "hp-002",
    name: "hp", 
    description: "HP Pavilion 14 - Intel Core i5, 8GB RAM, 512GB SSD",
    price: 58000 // Approximately ₹58,000 for $699
  },
  {
    id: "lenovo-001",
    name: "lenovo",
    description: "Lenovo ThinkPad X1 Carbon - Intel Core i7, 16GB RAM, 512GB SSD",
    price: 124000 // Approximately ₹1,24,000 for $1499
  },
  {
    id: "lenovo-002",
    name: "lenovo",
    description: "Lenovo Yoga 9i - Intel Core i5, 12GB RAM, 256GB SSD", 
    price: 83000 // Approximately ₹83,000 for $999
  }
];

const ChildrenForRedux = () => {
  const cart = useSelector((state) => state.cart);
  const totalItems = useSelector((state) => state.totalItems);
  const totalCost = useSelector((state) => state.totalCost);
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch({ type: "ADD_TO_CART", product });
  };

  const handleRemoveFromCart = (productId) => {
    dispatch({ type: "REMOVE_FROM_CART", productId });
  };

  const handleBuyNow = (product) => {
    alert(`Buy Now: ${product.description}\nPrice: ₹${product.price.toLocaleString('en-IN')}`);
  };

  const handleResetCart = () => {
    dispatch({ type: "RESET_CART" });
  };

  // Group products by brand for display
  const productsByBrand = products.reduce((acc, product) => {
    if (!acc[product.name]) {
      acc[product.name] = [];
    }
    acc[product.name].push(product);
    return acc;
  }, {});

  return (
    <div style={{ padding: '20px' }}>
      <h1>PRODUCT CATALOG</h1>
      
      {/* Total Summary */}
      <div style={{ 
        backgroundColor: '#f5f5f5', 
        padding: '15px', 
        marginBottom: '20px',
        borderRadius: '5px'
      }}>
        <h2>Cart Summary</h2>
        <p><strong>Total Items:</strong> {totalItems}</p>
        <p><strong>Total Cost:</strong> ₹{totalCost.toLocaleString('en-IN')}</p>
      </div>

      {/* Products by Brand */}
      {Object.keys(productsByBrand).map((brand) => (
        <div key={brand} style={{ marginBottom: '30px' }}>
          <h2>{brand.toUpperCase()}</h2>
          
          {productsByBrand[brand].map((product) => {
            const cartItem = cart[product.id];
            const quantity = cartItem ? cartItem.quantity : 0;
            
            return (
              <div key={product.id} style={{ 
                border: '1px solid #ddd', 
                padding: '15px', 
                margin: '10px 0',
                borderRadius: '5px'
              }}>
                <h3>Product ID: {product.id}</h3>
                <p><strong>Description:</strong> {product.description}</p>
                <p><strong>Price:</strong> ₹{product.price.toLocaleString('en-IN')}</p>
                
                <div style={{ marginTop: '15px' }}>
                  <button 
                    onClick={() => handleAddToCart(product)}
                    style={{ marginRight: '10px' }}
                  >
                    Add to Cart
                  </button>
                  
                  <button 
                    onClick={() => handleBuyNow(product)}
                    style={{ marginRight: '10px', backgroundColor: '#28a745' }}
                  >
                    Buy Now
                  </button>
                  
                  {quantity > 0 && (
                    <button 
                      onClick={() => handleRemoveFromCart(product.id)}
                      style={{ backgroundColor: '#dc3545' }}
                    >
                      Remove from Cart ({quantity})
                    </button>
                  )}
                </div>
                
                {quantity > 0 && (
                  <p style={{ marginTop: '10px', color: '#28a745' }}>
                    <strong>In cart:</strong> {quantity} item(s) - ₹{(product.price * quantity).toLocaleString('en-IN')}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      ))}
      
      <button 
        onClick={handleResetCart}
        style={{
          padding: '10px 20px',
          backgroundColor: '#ffc107',
          color: '#000',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}g
      >
        Reset Cart
      </button>
    </div>
  );
};

export default ChildrenForRedux;