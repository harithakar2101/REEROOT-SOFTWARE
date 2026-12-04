import { useState } from "react";
import { Package, ShoppingCart, Truck, CreditCard, Minus, Plus, X, Check, FileText, Star, LeafyGreen, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Link } from "react-router";

interface Product {
  id: string;
  name: string;
  type: "blocks" | "powder";
  available: number;
  unit: string;
  price: number;
  image: string;
  description: string;
  rating: number;
  features: string[];
}

interface CartItem {
  productId: string;
  quantity: number;
}

export function Marketplace() {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('card');
  const [products] = useState<Product[]>([
    {
      id: "1",
      name: "Premium Substrate Blocks",
      type: "blocks",
      available: 450,
      unit: "kg",
      price: 120,
      image: "https://images.unsplash.com/photo-1693414948175-f4a900185390?w=400",
      description: "High-quality compressed substrate blocks, perfect for agricultural and horticultural applications",
      rating: 4.8,
      features: ["Eco-friendly", "Long-lasting", "Easy to use"]
    },
    {
      id: "2",
      name: "Fine Substrate Powder",
      type: "powder",
      available: 680,
      unit: "kg",
      price: 95,
      image: "https://images.unsplash.com/photo-1693385998902-656569d40b88?w=400",
      description: "Premium quality substrate powder for versatile applications and optimal plant growth",
      rating: 4.6,
      features: ["Fine texture", "Nutrient-rich", "Fast-acting"]
    },
    {
      id: "3",
      name: "Bulk Substrate Blocks",
      type: "blocks",
      available: 2.5,
      unit: "tons",
      price: 110000,
      image: "https://images.unsplash.com/photo-1679816516757-d1e9d969ea6a?w=400",
      description: "Industrial-grade substrate blocks for large-scale operations and commercial farming",
      rating: 4.9,
      features: ["Wholesale pricing", "Industrial grade", "Bulk packaging"]
    },
    {
      id: "4",
      name: "Bulk Substrate Powder",
      type: "powder",
      available: 3.2,
      unit: "tons",
      price: 88000,
      image: "https://images.unsplash.com/photo-1693385998902-656569d40b88?w=400",
      description: "Cost-effective bulk substrate powder for commercial and industrial applications",
      rating: 4.7,
      features: ["Cost-effective", "Commercial grade", "Volume discount"]
    },
  ]);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addToCart = (productId: string) => {
    const existingItem = cart.find(item => item.productId === productId);
    if (existingItem) {
      setCart(cart.map(item =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { productId, quantity: 1 }]);
    }
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(cart.map(item =>
      item.productId === productId
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    ).filter(item => item.quantity > 0));
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.productId !== productId));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const product = products.find(p => p.id === item.productId);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  };

  const handleCheckout = () => {
    setShowCart(false);
    setShowCheckout(true);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate order confirmation PDF
    const orderConfirmation = `
╔════════════════════════════════════════════════════════════════════╗
║                    ORDER CONFIRMATION                              ║
║           REEROOT - Paper De-Inking Substrate System               ║
╚════════════════════════════════════════════════════════════════════╝

Order Date: ${new Date().toLocaleString()}
Order ID: ORD-${Date.now()}

═══════════════════════════════════════════════════════════════════
                        CUSTOMER DETAILS
═══════════════════════════════════════════════════════════════════
Name: Admin User
Email: admin@reeroot.com
Company: REEROOT Systems

═══════════════════════════════════════════════════════════════════
                        ORDER ITEMS
═══════════════════════════════════════════════════════════════════
${cart.map(item => {
  const product = products.find(p => p.id === item.productId);
  if (!product) return '';
  return `${product.name.padEnd(30)} x${item.quantity.toString().padStart(3)}    $${(product.price * item.quantity).toFixed(2).padStart(10)}`;
}).join('\n')}

═══════════════════════════════════════════════════════════════════
                        ORDER SUMMARY
═══════════════════════════════════════════════════════════════════
Subtotal:                                              $${getCartTotal().toFixed(2)}
Tax (10%):                                             $${(getCartTotal() * 0.1).toFixed(2)}
Shipping:                                              $50.00
─────────────────────────────────────────────────────────────────
TOTAL:                                                 $${(getCartTotal() * 1.1 + 50).toFixed(2)}

═══════════════════════════════════════════════════════════════════
                        SHIPPING INFORMATION
═══════════════════════════════════════════════════════════════════
Estimated Delivery: 3-5 Business Days
Shipping Method: Standard Ground Shipping
Tracking Number: Will be sent via email

═══════════════════════════════════════════════════════════════════
                        PAYMENT INFORMATION
═══════════════════════════════════════════════════════════════════
Payment Method: Credit Card (ending in ****1234)
Payment Status: CONFIRMED ✓

═══════════════════════════════════════════════════════════════════
                        TERMS & CONDITIONS
═══════════════════════════════════════════════════════════════════
• All sales are final unless product is defective
• Returns accepted within 30 days with original packaging
• Quality guaranteed for substrate effectiveness

Thank you for your order!

For questions, contact: support@reeroot.com
Phone: +1 (555) 123-4567

© 2026 REEROOT - Paper De-Inking Substrate System
    `;

    const blob = new Blob([orderConfirmation], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `REEROOT_Order_Confirmation_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    setOrderPlaced(true);
    setTimeout(() => {
      setCart([]);
      setShowCheckout(false);
      setOrderPlaced(false);
    }, 3000);
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <ShoppingCart className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Substrate Marketplace
              </h1>
              <p className="text-slate-600 mt-1">Browse and purchase premium substrate products</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/app/product-comparison"
              className="flex items-center gap-2 px-5 py-2.5 backdrop-blur-xl bg-white/80 border-2 border-blue-500 text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all hover:scale-105"
            >
              <TrendingUp className="w-5 h-5" />
              Compare
            </Link>
            <button
              onClick={() => setShowCart(true)}
              className="relative flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all hover:scale-105"
            >
              <ShoppingCart className="w-5 h-5" />
              View Cart
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-7 h-7 bg-gradient-to-br from-red-500 to-rose-500 text-white text-sm rounded-full flex items-center justify-center font-bold shadow-lg">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="backdrop-blur-xl bg-white/80 p-6 rounded-2xl shadow-xl border border-white/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Package className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-medium text-slate-600">Total Products</span>
            </div>
            <div className="text-3xl font-bold text-slate-900">{products.length}</div>
          </div>

          <div className="backdrop-blur-xl bg-white/80 p-6 rounded-2xl shadow-xl border border-white/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-medium text-slate-600">Items in Cart</span>
            </div>
            <div className="text-3xl font-bold text-slate-900">{cartItemCount}</div>
          </div>

          <div className="backdrop-blur-xl bg-white/80 p-6 rounded-2xl shadow-xl border border-white/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center shadow-lg shadow-rose-500/30">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-medium text-slate-600">Orders This Month</span>
            </div>
            <div className="text-3xl font-bold text-slate-900">12</div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {products.map((product) => (
            <div key={product.id} className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              {/* Product Image */}
              <div className="relative h-56 overflow-hidden bg-gradient-to-br from-slate-100 to-blue-100">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-slate-700 shadow-lg flex items-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  {product.rating}
                </div>
              </div>

              {/* Product Details */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{product.name}</h3>
                    <p className="text-sm text-slate-600">{product.description}</p>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.features.map((feature, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 rounded-full text-xs font-medium border border-blue-200"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Availability and Price */}
                <div className="space-y-3 mb-6 p-4 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 flex items-center gap-1">
                      <Package className="w-4 h-4" />
                      Available
                    </span>
                    <span className="font-semibold text-slate-900">
                      {product.available} {product.unit}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Price per {product.unit}</span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                      ₹{product.price.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => addToCart(product.id)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-gradient-to-r from-blue-500 via-cyan-500 to-sky-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Payment & Delivery */}
        <div className="backdrop-blur-xl bg-white/80 p-8 rounded-2xl shadow-xl border border-white/50">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Why Choose REEROOT?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-green-500/30">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-semibold text-slate-900 mb-1">Secure Payment</div>
                <div className="text-sm text-slate-600">Multiple payment options with encrypted transactions</div>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-semibold text-slate-900 mb-1">Fast Delivery</div>
                <div className="text-sm text-slate-600">Track your order in real-time with 3-5 day delivery</div>
              </div>
            </div>
          </div>
        </div>

        {/* Shopping Cart Modal */}
        {showCart && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full mx-4 shadow-2xl max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-zinc-200 flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-zinc-900">Shopping Cart</h3>
              <button onClick={() => setShowCart(false)} className="p-2 hover:bg-zinc-100 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-6">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-12 h-12 text-zinc-400 mx-auto mb-4" />
                  <p className="text-zinc-600">Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => {
                    const product = products.find(p => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <div key={item.productId} className="flex items-center justify-between p-4 border border-zinc-200 rounded-lg">
                        <div className="flex-1">
                          <div className="font-medium text-zinc-900">{product.name}</div>
                          <div className="text-sm text-zinc-600">₹{product.price.toLocaleString()} / {product.unit}</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.productId, -1)}
                              className="p-1 border border-zinc-300 rounded hover:bg-zinc-50"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.productId, 1)}
                              className="p-1 border border-zinc-300 rounded hover:bg-zinc-50"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="w-24 text-right font-medium">
                            ₹{(product.price * item.quantity).toLocaleString()}
                          </div>
                          <button
                            onClick={() => removeFromCart(item.productId)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-zinc-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-medium text-zinc-900">Total</span>
                  <span className="text-2xl font-semibold text-zinc-900">₹{getCartTotal().toLocaleString()}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full px-4 py-3 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-lg hover:from-teal-600 hover:to-cyan-700 transition-all shadow-lg"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {showCheckout && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full mx-4 shadow-2xl">
            <div className="p-6 border-b border-zinc-200">
              <h3 className="text-2xl font-semibold text-zinc-900">Checkout</h3>
            </div>

            {orderPlaced ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-teal-600" />
                </div>
                <h4 className="text-xl font-semibold text-zinc-900 mb-2">Order Placed Successfully!</h4>
                <p className="text-zinc-600">You will receive a confirmation email shortly.</p>
              </div>
            ) : (
              <form onSubmit={handlePlaceOrder} className="p-6">
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">Email</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                      placeholder="+91 1234567890"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">Delivery Address</label>
                    <textarea
                      required
                      rows={3}
                      className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                      placeholder="Enter complete delivery address"
                    />
                  </div>

                  {/* Payment Method Selection */}
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-3">Payment Method</label>
                    <div className="space-y-3">
                      <div
                        onClick={() => setPaymentMethod('card')}
                        className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          paymentMethod === 'card'
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-slate-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            paymentMethod === 'card' ? 'border-blue-500' : 'border-slate-300'
                          }`}>
                            {paymentMethod === 'card' && <div className="w-3 h-3 rounded-full bg-blue-500" />}
                          </div>
                          <CreditCard className="w-6 h-6 text-slate-600" />
                          <div>
                            <div className="font-semibold text-slate-900">Credit/Debit Card</div>
                            <div className="text-xs text-slate-600">Visa, Mastercard, Rupay</div>
                          </div>
                        </div>
                      </div>

                      <div
                        onClick={() => setPaymentMethod('upi')}
                        className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          paymentMethod === 'upi'
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-slate-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            paymentMethod === 'upi' ? 'border-blue-500' : 'border-slate-300'
                          }`}>
                            {paymentMethod === 'upi' && <div className="w-3 h-3 rounded-full bg-blue-500" />}
                          </div>
                          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#60A5FA"/>
                            <path d="M2 17L12 22L22 17" stroke="#60A5FA" strokeWidth="2"/>
                          </svg>
                          <div>
                            <div className="font-semibold text-slate-900">UPI Payment</div>
                            <div className="text-xs text-slate-600">Google Pay, PhonePe, Paytm</div>
                          </div>
                        </div>
                      </div>

                      <div
                        onClick={() => setPaymentMethod('cod')}
                        className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          paymentMethod === 'cod'
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-slate-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            paymentMethod === 'cod' ? 'border-blue-500' : 'border-slate-300'
                          }`}>
                            {paymentMethod === 'cod' && <div className="w-3 h-3 rounded-full bg-blue-500" />}
                          </div>
                          <Package className="w-6 h-6 text-slate-600" />
                          <div>
                            <div className="font-semibold text-slate-900">Cash on Delivery</div>
                            <div className="text-xs text-slate-600">Pay when you receive</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-50 p-4 rounded-lg mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-zinc-600">Subtotal</span>
                    <span className="font-medium">₹{getCartTotal().toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-zinc-600">Delivery</span>
                    <span className="font-medium">₹500</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-zinc-200">
                    <span className="font-semibold text-zinc-900">Total</span>
                    <span className="text-xl font-semibold text-zinc-900">₹{(getCartTotal() + 500).toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-lg hover:from-teal-600 hover:to-cyan-700 transition-all shadow-lg"
                  >
                    Place Order
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCheckout(false)}
                    className="px-4 py-3 border border-zinc-300 rounded-lg hover:bg-zinc-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}