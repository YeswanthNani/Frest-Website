


import React, { useState } from 'react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [authModal, setAuthModal] = useState(null); 
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  

  const [contactMethod, setContactMethod] = useState('email');
  const [signupContactMethod, setSignupContactMethod] = useState('email');
  const [forgotContactMethod, setForgotContactMethod] = useState('email');
  
  
  const [loginData, setLoginData] = useState({
    email: '',
    phone: '',
    password: '',


  });
  
  
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  
  
  const [forgotPasswordData, setForgotPasswordData] = useState({
    email: '',
    phone: ''
  });
  
  
  const [formErrors, setFormErrors] = useState({});
  
  
  const [cartItems, setCartItems] = useState([
    
    { id: 1, name: 'Blueberry Zest', price: 10.00, quantity: 2 },
    { id: 2, name: 'Plum Haze', price: 10.00, quantity: 1 },
    { id: 2, name: 'Ginger Tangerine', price: 10.00, quantity: 1 },
    { id: 2, name: 'Lime Margarita', price: 10.00, quantity: 1 }

  ]);
  

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));

    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  
  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData(prev => ({
      ...prev,
      [name]: value
    }));
 
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  
  const handleForgotPasswordChange = (e) => {
    const { name, value } = e.target;
    setForgotPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  
  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };
  
  
  const validatePhone = (phone) => {
    
    const cleanedPhone = phone.replace(/\D/g, '');
   
    return cleanedPhone.length >= 10 && cleanedPhone.length <= 15;
  };
  
  
  const validateLoginForm = () => {
    const errors = {};
    
    if (contactMethod === 'email') {
      if (!loginData.email) {
        errors.email = 'Please fill in this field.';
      } else if (!validateEmail(loginData.email)) {
        errors.email = 'Please enter a valid email address.';
      }
    } else {
      if (!loginData.phone) {
        errors.phone = 'Please fill in this field.';
      } else if (!validatePhone(loginData.phone)) {
        errors.phone = 'Please enter a valid phone number.';
      }
    }
    
    if (!loginData.password) {
      errors.password = 'Please fill in this field.';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };
  
 
  const validateSignupForm = () => {
    const errors = {};
    
    if (!signupData.name) {
      errors.name = 'Please fill in this field.';
    }
    
    if (signupContactMethod === 'email') {
      if (!signupData.email) {
        errors.email = 'Please fill in this field.';
      } else if (!validateEmail(signupData.email)) {
        errors.email = 'Please enter a valid email address.';
      }
    } else {
      if (!signupData.phone) {
        errors.phone = 'Please fill in this field.';
      } else if (!validatePhone(signupData.phone)) {
        errors.phone = 'Please enter a valid phone number.';
      }
    }
    
    if (!signupData.password) {
      errors.password = 'Please fill in this field.';
    } else if (signupData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }
    
    if (!signupData.confirmPassword) {
      errors.confirmPassword = 'Please fill in this field.';
    } else if (signupData.password !== signupData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };
  
  
  const validateForgotPasswordForm = () => {
    const errors = {};
    
    if (forgotContactMethod === 'email') {
      if (!forgotPasswordData.email) {
        errors.email = 'Please fill in this field.';
      } else if (!validateEmail(forgotPasswordData.email)) {
        errors.email = 'Please enter a valid email address.';
      }
    } else {
      if (!forgotPasswordData.phone) {
        errors.phone = 'Please fill in this field.';
      } else if (!validatePhone(forgotPasswordData.phone)) {
        errors.phone = 'Please enter a valid phone number.';
      }
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };
  
  
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (validateLoginForm()) {
      const loginInfo = contactMethod === 'email' 
        ? { email: loginData.email, password: loginData.password }
        : { phone: loginData.phone, password: loginData.password };
      
      console.log('Login data:', loginInfo);
      showNotificationPopup('Successfully logged in!');
      setAuthModal(null);
      setLoginData({ email: '', phone: '', password: '' });
    }
  };
  
  
  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (validateSignupForm()) {
      const signupInfo = {
        name: signupData.name,
        password: signupData.password,
        ...(signupContactMethod === 'email' 
          ? { email: signupData.email }
          : { phone: signupData.phone })
      };
      
      console.log('Signup data:', signupInfo);
      showNotificationPopup('Account created successfully!');
      setAuthModal(null);
      setSignupData({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
    }
  };
  
  
  const handleForgotPasswordSubmit = (e) => {
    e.preventDefault();
    if (validateForgotPasswordForm()) {
      const contactInfo = forgotContactMethod === 'email' 
        ? { email: forgotPasswordData.email }
        : { phone: forgotPasswordData.phone };
      
      console.log('Forgot password request for:', contactInfo);
      showNotificationPopup(`Password reset link has been sent to your ${forgotContactMethod}!`);
      setAuthModal(null);
      setForgotPasswordData({ email: '', phone: '' });
    }
  };
  
 
  const showNotificationPopup = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };
  
 
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  
  
  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };
  
 
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
      return;
    }
    
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };
  
  
  const handleCheckout = () => {
    console.log('Proceeding to checkout with items:', cartItems);
    showNotificationPopup('Proceeding to checkout...');
    setIsCartOpen(false);
  };
  
  
  const handleBuyNow = () => {
    console.log('Processing buy now for items:', cartItems);
    showNotificationPopup('Processing your order...');
    setIsCartOpen(false);
    
  };

  return (
    <>
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-purple-700">FREST</div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-purple-700 transition">Home</a>
            <a href="#shop" className="text-gray-700 hover:text-purple-700 transition">Shop</a>
            <a href="#about" className="text-gray-700 hover:text-purple-700 transition">About</a>
            <a href="#recipes" className="text-gray-700 hover:text-purple-700 transition">Recipes</a>
            <a href="#blog" className="text-gray-700 hover:text-purple-700 transition">Blog</a>
          </div>
          
          <div className="flex space-x-4 items-center">
            <button 
              className="text-gray-700 hover:text-purple-700 transition"
              onClick={() => setAuthModal('signin')}
            >
              Log In
            </button>
            <button 
              className="text-gray-700 hover:text-purple-700 transition relative"
              onClick={() => setIsCartOpen(true)}
            >
              Cart
              <span className="ml-1">🛒</span>
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-purple-700 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {cartItems.reduce((count, item) => count + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>

          <button 
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-2">
              <a href="#home" className="block py-2 text-gray-700 hover:text-purple-700">Home</a>
              <a href="#shop" className="block py-2 text-gray-700 hover:text-purple-700">Shop</a>
              <a href="#about" className="block py-2 text-gray-700 hover:text-purple-700">About</a>
              <a href="#recipes" className="block py-2 text-gray-700 hover:text-purple-700">Recipes</a>
              <a href="#blog" className="block py-2 text-gray-700 hover:text-purple-700">Blog</a>
            </div>
          </div>
        )}
      </nav>

     
      {showNotification && (
        <div className="fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-pulse">
          {notificationMessage}
        </div>
      )}

      
      {authModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          
          
          {authModal === 'signin' && (
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-70"></div>
              <div className="relative bg-white bg-opacity-95 backdrop-blur-lg rounded-2xl p-3 border border-white border-opacity-30 shadow-2xl">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-xl font-bold text-gray-800">Welcome Back</h2>
                  <button 
                    onClick={() => setAuthModal(null)}
                    className="text-gray-600 hover:text-gray-800 transition"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <form onSubmit={handleLoginSubmit}>
                  <div className="mb-3">
                    <div className="flex bg-gray-100 rounded-lg p-1 mb-2">
                      <button
                        type="button"
                        className={`flex-1 py-1 px-2 rounded-md transition-all text-xs ${
                          contactMethod === 'email' 
                            ? 'bg-white text-purple-600 shadow-md' 
                            : 'text-gray-600 hover:bg-gray-200'
                        }`}
                        onClick={() => setContactMethod('email')}
                      >
                        <svg className="w-3 h-3 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Email
                      </button>
                      <button
                        type="button"
                        className={`flex-1 py-1 px-2 rounded-md transition-all text-xs ${
                          contactMethod === 'phone' 
                            ? 'bg-white text-purple-600 shadow-md' 
                            : 'text-gray-600 hover:bg-gray-200'
                        }`}
                        onClick={() => setContactMethod('phone')}
                      >
                        <svg className="w-3 h-3 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        Phone
                      </button>
                    </div>
                    
                    {contactMethod === 'email' ? (
                      <div className="relative">
                        <input
                          className={`w-full px-2 py-1 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm ${formErrors.email ? 'border-red-400' : ''}`}
                          name="email"
                          type="email"
                          placeholder="Enter your email"
                          value={loginData.email}
                          onChange={handleLoginChange}
                        />
                        {formErrors.email && (
                          <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>
                        )}
                      </div>
                    ) : (
                      <div className="relative">
                        <input
                          className={`w-full px-2 py-1 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm ${formErrors.phone ? 'border-red-400' : ''}`}
                          name="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          value={loginData.phone}
                          onChange={handleLoginChange}
                        />
                        {formErrors.phone && (
                          <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="mb-3">
                    <div className="relative">
                      <input
                        className={`w-full px-2 py-1 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm ${formErrors.password ? 'border-red-400' : ''}`}
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                      />
                      {formErrors.password && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.password}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-3">
                    <button
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-1 px-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition duration-200 transform hover:scale-105 shadow-lg text-sm"
                      type="submit"
                    >
                      Sign In
                    </button>
                  </div>
                  
                  <div className="text-center">
                    <button 
                      type="button"
                      className="text-purple-600 hover:text-purple-800 text-xs transition" 
                      onClick={() => setAuthModal('forgot')}
                    >
                      Forgot your password?
                    </button>
                  </div>
                  
                  <div className="mt-2 text-center">
                    <p className="text-gray-600 text-xs">Don't have an account? 
                      <button 
                        type="button"
                        className="text-purple-600 font-bold ml-1 hover:text-purple-800" 
                        onClick={() => setAuthModal('signup')}
                      >
                        Sign Up
                      </button>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          )}

        
          {authModal === 'signup' && (
            <div className="bg-white rounded-3xl p-3 w-full max-w-md shadow-2xl">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Create Account</h2>
                  <p className="text-gray-500 text-xs mt-1">Join FREST today</p>
                </div>
                <button 
                  onClick={() => setAuthModal(null)}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
            
              <div className="flex items-center justify-center mb-2">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold">1</div>
                  <div className="w-8 h-0.5 bg-purple-600"></div>
                  <div className="w-4 h-4 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
                  <div className="w-8 h-0.5 bg-gray-300"></div>
                  <div className="w-4 h-4 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-xs font-bold">3</div>
                </div>
              </div>
              
              <form onSubmit={handleSignupSubmit}>
                <div className="mb-2">
                  <label className="block text-gray-700 text-xs font-semibold mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      className={`w-full px-2 py-1 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition text-xs ${formErrors.name ? 'border-red-500' : 'border-gray-200'}`}
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={signupData.name}
                      onChange={handleSignupChange}
                    />
                    <div className="absolute right-2 top-1.5 text-gray-400">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    {formErrors.name && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
                    )}
                  </div>
                </div>
                
                <div className="mb-2">
                  <label className="block text-gray-700 text-xs font-semibold mb-1">
                    Contact Method
                  </label>
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      className={`py-1 px-2 rounded-lg border-2 transition-all text-xs ${
                        signupContactMethod === 'email' 
                          ? 'border-purple-500 bg-purple-50 text-purple-700' 
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                      onClick={() => setSignupContactMethod('email')}
                    >
                      <svg className="w-3 h-3 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Email
                    </button>
                    <button
                      type="button"
                      className={`py-1 px-2 rounded-lg border-2 transition-all text-xs ${
                        signupContactMethod === 'phone' 
                          ? 'border-purple-500 bg-purple-50 text-purple-700' 
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                      onClick={() => setSignupContactMethod('phone')}
                    >
                      <svg className="w-3 h-3 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Phone
                    </button>
                  </div>
                </div>
                
                {signupContactMethod === 'email' ? (
                  <div className="mb-2">
                    <label className="block text-gray-700 text-xs font-semibold mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        className={`w-full px-2 py-1 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition text-xs ${formErrors.email ? 'border-red-500' : 'border-gray-200'}`}
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        value={signupData.email}
                        onChange={handleSignupChange}
                      />
                      <div className="absolute right-2 top-1.5 text-gray-400">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      {formErrors.email && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="mb-2">
                    <label className="block text-gray-700 text-xs font-semibold mb-1">
                      Phone Number
                    </label>
                    <div className="relative">
                      <input
                        className={`w-full px-2 py-1 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition text-xs ${formErrors.phone ? 'border-red-500' : 'border-gray-200'}`}
                        name="phone"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        value={signupData.phone}
                        onChange={handleSignupChange}
                      />
                      <div className="absolute right-2 top-1.5 text-gray-400">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      {formErrors.phone && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>
                      )}
                    </div>
                  </div>
                )}
                
                <div className="mb-2">
                  <label className="block text-gray-700 text-xs font-semibold mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      className={`w-full px-2 py-1 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition text-xs ${formErrors.password ? 'border-red-500' : 'border-gray-200'}`}
                      name="password"
                      type="password"
                      placeholder="•••••••"
                      value={signupData.password}
                      onChange={handleSignupChange}
                    />
                    <div className="absolute right-2 top-1.5 text-gray-400">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    {formErrors.password && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.password}</p>
                    )}
                  </div>
                </div>
                
                <div className="mb-3">
                  <label className="block text-gray-700 text-xs font-semibold mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      className={`w-full px-2 py-1 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition text-xs ${formErrors.confirmPassword ? 'border-red-500' : 'border-gray-200'}`}
                      name="confirmPassword"
                      type="password"
                      placeholder="•••••••"
                      value={signupData.confirmPassword}
                      onChange={handleSignupChange}
                    />
                    <div className="absolute right-2 top-1.5 text-gray-400">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    {formErrors.confirmPassword && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.confirmPassword}</p>
                    )}
                  </div>
                </div>
                
                <div className="mb-3">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-1 rounded text-purple-600" required />
                    <span className="text-xs text-gray-600">I agree to Terms & Conditions</span>
                  </label>
                </div>
                
                <button
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-1 px-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition duration-200 transform hover:scale-105 shadow-lg text-sm"
                  type="submit"
                >
                  Create Account
                </button>
                
                <div className="mt-2 text-center">
                  <p className="text-gray-600 text-xs">Already have an account? 
                    <button 
                      type="button"
                      className="text-purple-600 font-bold ml-1 hover:text-purple-800" 
                      onClick={() => setAuthModal('signin')}
                    >
                      Sign In
                    </button>
                  </p>
                </div>
              </form>
            </div>
          )}

         
          {authModal === 'forgot' && (
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl p-3 w-full max-w-md shadow-2xl">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Reset Password</h2>
                  <p className="text-gray-600 text-xs mt-1">Secure account recovery</p>
                </div>
                <button 
                  onClick={() => setAuthModal(null)}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
            
              <div className="flex justify-center mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
              </div>
              
              <p className="text-center text-gray-700 text-xs mb-2">
                We'll send you a secure link to reset your password
              </p>
              
              <form onSubmit={handleForgotPasswordSubmit}>
                <div className="mb-3">
                  <label className="block text-gray-700 text-xs font-semibold mb-1">
                    Choose recovery method
                  </label>
                  <div className="space-y-1">
                    <label className={`flex items-center p-2 bg-white rounded-lg border-2 cursor-pointer transition-all ${
                      forgotContactMethod === 'email' 
                        ? 'border-blue-500 shadow-md' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="forgotContactMethod"
                        value="email"
                        checked={forgotContactMethod === 'email'}
                        onChange={(e) => setForgotContactMethod(e.target.value)}
                        className="mr-2 text-blue-600"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-gray-800 text-xs">Email Address</div>
                        <div className="text-xs text-gray-500">Receive link via email</div>
                      </div>
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </label>
                    
                    <label className={`flex items-center p-2 bg-white rounded-lg border-2 cursor-pointer transition-all ${
                      forgotContactMethod === 'phone' 
                        ? 'border-blue-500 shadow-md' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="forgotContactMethod"
                        value="phone"
                        checked={forgotContactMethod === 'phone'}
                        onChange={(e) => setForgotContactMethod(e.target.value)}
                        className="mr-2 text-blue-600"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-gray-800 text-xs">Phone Number</div>
                        <div className="text-xs text-gray-500">Receive code via SMS</div>
                      </div>
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </label>
                  </div>
                </div>
                
                {forgotContactMethod === 'email' ? (
                  <div className="mb-3">
                    <label className="block text-gray-700 text-xs font-semibold mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        className={`w-full px-2 py-1 bg-white border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-xs ${formErrors.email ? 'border-red-500' : 'border-gray-200'}`}
                        name="email"
                        type="email"
                        placeholder="Enter your email address"
                        value={forgotPasswordData.email}
                        onChange={handleForgotPasswordChange}
                      />
                      {formErrors.email && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="mb-3">
                    <label className="block text-gray-700 text-xs font-semibold mb-1">
                      Phone Number
                    </label>
                    <div className="relative">
                      <input
                        className={`w-full px-2 py-1 bg-white border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-xs ${formErrors.phone ? 'border-red-500' : 'border-gray-200'}`}
                        name="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={forgotPasswordData.phone}
                        onChange={handleForgotPasswordChange}
                      />
                      {formErrors.phone && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>
                      )}
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-2">
                  <button
                    className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-1 px-3 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition duration-200 transform hover:scale-105 shadow-lg mr-2 text-xs"
                    type="submit"
                  >
                    Send Reset Link
                  </button>
                  <button 
                    type="button"
                    className="px-2 py-1 text-gray-600 hover:text-gray-800 font-medium text-xs transition" 
                    onClick={() => setAuthModal('signin')}
                  >
                    Cancel
                  </button>
                </div>
              </form>
              
              <div className="mt-2 p-2 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start">
                  <svg className="w-3 h-3 text-blue-600 mt-0.5 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xs text-blue-800">
                    For security reasons, reset link will expire after 24 hours.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

    
      {isCartOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-md max-h-[80vh] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Your Cart</h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {cartItems.length === 0 ? (
              <div className="flex-grow flex items-center justify-center">
                <p className="text-gray-500 text-center">Your cart is empty</p>
              </div>
            ) : (
              <>
                <div className="flex-grow overflow-y-auto mb-4">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex items-center justify-between mb-4 pb-4 border-b">
                      <div className="flex-grow">
                        <h3 className="font-medium text-gray-800">{item.name}</h3>
                        <p className="text-gray-600">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                        >
                          -
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                        >
                          +
                        </button>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="ml-2 text-red-500 hover:text-red-700"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex justify-between mb-4">
                    <span className="text-lg font-medium">Total:</span>
                    <span className="text-lg font-bold">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                      onClick={handleCheckout}
                    >
                      Checkout
                    </button>
                    <button 
                      className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                      onClick={handleBuyNow}
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;