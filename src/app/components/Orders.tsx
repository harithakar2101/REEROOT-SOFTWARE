import { useState } from "react";
import { Package, Truck, CheckCircle, Clock, MapPin, Download } from "lucide-react";

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  shippingAddress: string;
  trackingNumber?: string;
  estimatedDelivery: string;
}

export function Orders() {
  const [orders] = useState<Order[]>([
    {
      id: '1',
      orderNumber: 'ORD-2026-001',
      date: '2026-04-15',
      status: 'delivered',
      items: [
        { name: 'Premium Substrate Blocks', quantity: 2, price: 120 },
        { name: 'Fine Substrate Powder', quantity: 1, price: 95 }
      ],
      total: 335,
      shippingAddress: '123 Main St, City, Country',
      trackingNumber: 'TRK123456789',
      estimatedDelivery: '2026-04-18'
    },
    {
      id: '2',
      orderNumber: 'ORD-2026-002',
      date: '2026-04-16',
      status: 'shipped',
      items: [
        { name: 'Bulk Substrate Blocks', quantity: 1, price: 110000 }
      ],
      total: 110000,
      shippingAddress: '456 Farm Road, Agricultural District',
      trackingNumber: 'TRK987654321',
      estimatedDelivery: '2026-04-20'
    },
    {
      id: '3',
      orderNumber: 'ORD-2026-003',
      date: '2026-04-17',
      status: 'processing',
      items: [
        { name: 'Premium Substrate Blocks', quantity: 5, price: 120 }
      ],
      total: 600,
      shippingAddress: '789 Green Valley, Organic Farm',
      estimatedDelivery: '2026-04-22'
    }
  ]);

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-300';
      case 'processing': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'shipped': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'delivered': return 'bg-green-100 text-green-700 border-green-300';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending': return <Clock className="w-5 h-5" />;
      case 'processing': return <Package className="w-5 h-5" />;
      case 'shipped': return <Truck className="w-5 h-5" />;
      case 'delivered': return <CheckCircle className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Package className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                My Orders
              </h1>
              <p className="text-slate-600 text-sm">Track and manage your substrate orders</p>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 overflow-hidden">
              {/* Order Header */}
              <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{order.orderNumber}</h3>
                    <p className="text-sm text-slate-600">Placed on {new Date(order.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                  <div className={`px-4 py-2 rounded-full border-2 font-semibold text-sm flex items-center gap-2 ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative">
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-medium text-slate-600">Order Placed</span>
                    <span className="text-xs font-medium text-slate-600">Processing</span>
                    <span className="text-xs font-medium text-slate-600">Shipped</span>
                    <span className="text-xs font-medium text-slate-600">Delivered</span>
                  </div>
                  <div className="relative h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="absolute h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-500"
                      style={{
                        width: order.status === 'pending' ? '25%' :
                               order.status === 'processing' ? '50%' :
                               order.status === 'shipped' ? '75%' : '100%'
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Items */}
                  <div>
                    <h4 className="font-bold text-slate-900 mb-4">Order Items</h4>
                    <div className="space-y-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-start p-3 bg-slate-50 rounded-xl">
                          <div className="flex-1">
                            <div className="font-semibold text-slate-900">{item.name}</div>
                            <div className="text-sm text-slate-600">Quantity: {item.quantity}</div>
                          </div>
                          <div className="font-bold text-slate-900">₹{(item.price * item.quantity).toLocaleString()}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center">
                      <span className="font-bold text-slate-900">Total Amount:</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                        ₹{order.total.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Shipping Info */}
                  <div>
                    <h4 className="font-bold text-slate-900 mb-4">Shipping Information</h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-medium text-slate-700 mb-1">Delivery Address</div>
                            <div className="text-sm text-slate-900">{order.shippingAddress}</div>
                          </div>
                        </div>
                      </div>

                      {order.trackingNumber && (
                        <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
                          <div className="flex items-start gap-3">
                            <Truck className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <div className="text-sm font-medium text-slate-700 mb-1">Tracking Number</div>
                              <div className="text-sm font-mono text-purple-900">{order.trackingNumber}</div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                        <div className="flex items-start gap-3">
                          <Clock className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-medium text-slate-700 mb-1">
                              {order.status === 'delivered' ? 'Delivered On' : 'Estimated Delivery'}
                            </div>
                            <div className="text-sm text-green-900 font-semibold">
                              {new Date(order.estimatedDelivery).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 pt-6 border-t border-slate-200 flex gap-4">
                  <button
                    onClick={() => {}}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all hover:scale-105"
                  >
                    <Download className="w-5 h-5" />
                    Download Invoice
                  </button>
                  {order.status === 'shipped' && (
                    <button className="flex items-center gap-2 px-6 py-3 backdrop-blur-xl bg-white border-2 border-blue-500 text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all">
                      <Truck className="w-5 h-5" />
                      Track Shipment
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {orders.length === 0 && (
          <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-12 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Package className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Orders Yet</h3>
            <p className="text-slate-600 mb-6">Start shopping to see your orders here</p>
            <a
              href="/app/marketplace"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all hover:scale-105"
            >
              Browse Products
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
