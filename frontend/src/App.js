import React, { useState } from 'react';

import './App.css';

import axios from 'axios';

export default function App() {

  const [page, setPage] = useState('home');

  const [cart, setCart] = useState([]);

  const [showMessage, setShowMessage] = useState(false);

  const [reviewInputs, setReviewInputs] = useState({});

  const [newProduct, setNewProduct] = useState({
    name: '',
    description: ''
  });

  const [products, setProducts] = useState([

    {
      id: 1,
      name: 'iPhone 15 Pro',
      description: 'Premium Apple smartphone with amazing camera and powerful performance.',
      rating: 4.8,
      likes: 120,
      comments: [
        'Amazing performance',
        'Very smooth experience'
      ]
    },

    {
      id: 2,
      name: 'Sony Headphones',
      description: 'Wireless noise cancelling headphones with premium sound quality.',
      rating: 4.7,
      likes: 90,
      comments: [
        'Sound quality is excellent',
        'Battery backup is good'
      ]
    },

    {
      id: 3,
      name: 'Gaming Laptop',
      description: 'High performance gaming laptop suitable for gaming and editing.',
      rating: 4.6,
      likes: 80,
      comments: [
        'Runs games smoothly',
        'Very powerful'
      ]
    }

  ]);

  // ADD TO CART

  const addToCart = (product) => {

    setCart([...cart, product]);

    alert(product.name + ' added to cart. Go to cart to confirm order.');

  };

  // REMOVE FROM CART

  const removeFromCart = (index) => {

    const updatedCart = [...cart];

    updatedCart.splice(index, 1);

    setCart(updatedCart);

  };

  // CONFIRM ORDER

  const confirmOrder = async () => {

    for (let item of cart) {

      await axios.post(
        'http://localhost:5000/api/orders',
        {
          customerName: 'Customer',
          productName: item.name,
          quantity: 1,
          address: 'Mysore'
        }
      );

    }

    setCart([]);

    setShowMessage(true);

  };

  // ADD PRODUCT

  const addProduct = async () => {

    if (!newProduct.name || !newProduct.description) {

      alert('Please fill all fields');

      return;

    }

    const addedProduct = {

      id: products.length + 1,

      name: newProduct.name,

      description: newProduct.description,

      rating: 4.5,

      likes: 0,

      comments: [
        'New product added'
      ]

    };

    setProducts([...products, addedProduct]);

    await axios.post(
      'http://localhost:5000/api/products',
      addedProduct
    );

    alert('Product Added Successfully');

    setNewProduct({
      name: '',
      description: ''
    });

  };

  // LIKE PRODUCT

  const likeProduct = (id) => {

    const updatedProducts = products.map((product) => {

      if (product.id === id) {

        return {
          ...product,
          likes: product.likes + 1
        };

      }

      return product;

    });

    setProducts(updatedProducts);

  };

  // ADD REVIEW

  const addReview = (id) => {

    const reviewText = reviewInputs[id];

    if (!reviewText) {

      alert('Please enter a review');

      return;

    }

    const updatedProducts = products.map((product) => {

      if (product.id === id) {

        return {
          ...product,
          comments: [...product.comments, reviewText]
        };

      }

      return product;

    });

    setProducts(updatedProducts);

    setReviewInputs({
      ...reviewInputs,
      [id]: ''
    });

  };

  return (

    <div>

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          ⭐ ProductReview Hub
        </div>

        <ul>

          <li>
            <button onClick={() => setPage('home')}>
              Home
            </button>
          </li>

          <li>
            <button onClick={() => setPage('products')}>
              Products
            </button>
          </li>

          <li>
            <button onClick={() => setPage('addproduct')}>
              Add Product
            </button>
          </li>

          <li>
            <button onClick={() => setPage('about')}>
              About
            </button>
          </li>

          <li>
            <button onClick={() => setPage('services')}>
              Services
            </button>
          </li>

          <li>
            <button onClick={() => setPage('feedback')}>
              Feedback
            </button>
          </li>

          <li>
            <button onClick={() => setPage('cart')}>
              Cart ({cart.length})
            </button>
          </li>

        </ul>

      </nav>

      {/* HOME */}

      {page === 'home' && (

        <div className="hero">

          <h1>
            Welcome to ProductReview Hub
          </h1>

          <p>
            Find trusted reviews before buying products online.
          </p>

          <p>
            Explore top rated gadgets, electronics and accessories reviewed by users.
          </p>

          <button onClick={() => setPage('products')}>
            Explore Products
          </button>

        </div>

      )}

      {/* PRODUCTS */}

      {page === 'products' && (

        <div className="container">

          <h2 className="title">
            Featured Products
          </h2>

          <div className="product-grid">

            {products.map((product) => (

              <div className="product-card" key={product.id}>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="rating">
                  ⭐ {product.rating}
                </div>

                <div className="likes">
                  ❤️ {product.likes} Likes
                </div>

                <button
                  className="like-btn"
                  onClick={() => likeProduct(product.id)}
                >
                  Like 👍
                </button>

                <div className="reviews">

                  <h4>User Reviews</h4>

                  {product.comments.map((comment, index) => (

                    <div className="comment" key={index}>
                      💬 {comment}
                    </div>

                  ))}

                  <input
                    type="text"
                    placeholder="Write your review"
                    value={reviewInputs[product.id] || ''}
                    onChange={(e) =>
                      setReviewInputs({
                        ...reviewInputs,
                        [product.id]: e.target.value
                      })
                    }
                  />

                  <button
                    className="review-btn"
                    onClick={() => addReview(product.id)}
                  >
                    Add Review
                  </button>

                </div>

                <button
                  className="buy-btn"
                  onClick={() => addToCart(product)}
                >
                  Buy Product
                </button>

              </div>

            ))}

          </div>

        </div>

      )}

      {/* ADD PRODUCT */}

      {page === 'addproduct' && (

        <div className="form-page">

          <div className="form-box">

            <h2>Add New Product</h2>

            <input
              type="text"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  name: e.target.value
                })
              }
            />

            <textarea
              placeholder="Description"
              value={newProduct.description}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  description: e.target.value
                })
              }
            />

            <button onClick={addProduct}>
              Add Product
            </button>

          </div>

        </div>

      )}

      {/* CART */}

      {page === 'cart' && (

        <div className="container">

          <h2 className="title">
            Your Cart
          </h2>

          {cart.length === 0 ? (

            <p>No items in cart</p>

          ) : (

            cart.map((item, index) => (

              <div className="cart-item" key={index}>

                <h3>{item.name}</h3>

                <button
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </button>

              </div>

            ))

          )}

          {cart.length > 0 && (

            <button
              className="confirm-btn"
              onClick={confirmOrder}
            >
              Confirm Order
            </button>

          )}

          {showMessage && (

            <div className="success">

              ✅ Order placed successfully.
              Product will be delivered soon.

            </div>

          )}

        </div>

      )}

      {/* ABOUT */}

      {page === 'about' && (

        <div className="content-box">

          <h2>About ProductReview Hub</h2>

          <p>
            ProductReview Hub is a modern MERN stack web application
            developed to help users explore products,
            read honest reviews and purchase products easily.
          </p>

          <p>
            This platform allows users to check ratings,
            view customer feedback, like products and share reviews
            before making buying decisions.
          </p>

          <p>
            Users can also add their own products to the platform,
            interact with reviews and manage products through a simple interface.
          </p>

          <p>
            The project is developed using React JS for frontend,
            Express JS and Node JS for backend and MongoDB for database storage.
          </p>

          <p>
            The main objective of this project is to provide
            an interactive and user friendly product review platform
            similar to modern e-commerce websites.
          </p>

        </div>

      )}

      {/* SERVICES */}

      {page === 'services' && (

        <div className="content-box">

          <h2>Our Services</h2>

          <ul>

            <li>Product Reviews and Ratings</li>

            <li>Buy Products Online</li>

            <li>Add and Manage Products</li>

            <li>Interactive Cart System</li>

            <li>User Review System</li>

            <li>MongoDB Database Storage</li>

            <li>Responsive MERN Stack Website</li>

          </ul>

        </div>

      )}

      {/* FEEDBACK */}

      {page === 'feedback' && (

        <div className="form-page">

          <div className="form-box">

            <h2>Feedback Form</h2>

            <input type="text" placeholder="Your Name" />

            <input type="email" placeholder="Your Email" />

            <textarea placeholder="Your Feedback" />

            <button>
              Submit Feedback
            </button>

          </div>

        </div>

      )}

      {/* FOOTER */}

      <footer className="footer">

        © 2025 ProductReview Hub | productreview@gmail.com

      </footer>

    </div>

  );

}