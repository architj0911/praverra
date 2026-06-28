"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  // Authenticate admin session
  useEffect(() => {
    const auth = localStorage.getItem("praverra_admin_auth");
    if (auth !== "true") {
      router.push("/admin/login");
    } else {
      setIsAdmin(true);
      fetchOrders();
    }
  }, []);

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      if (data.success) {
        setOrders(data.orders);
        if (data.orders.length > 0 && !selectedOrder) {
          setSelectedOrder(data.orders[0]);
        } else if (selectedOrder) {
          // Sync selected order state
          const updated = data.orders.find(o => o.orderId === selectedOrder.orderId);
          if (updated) setSelectedOrder(updated);
        }
      }
    } catch (e) {
      console.error("Failed to load orders:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    setIsUpdating(true);
    try {
      const res = await fetch("/api/orders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, status: newStatus }),
      });

      const data = await res.json();
      if (data.success) {
        // Refresh local orders list
        await fetchOrders();
      } else {
        alert("Failed to update status: " + data.error);
      }
    } catch (e) {
      console.error(e);
      alert("Error updating order status.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("praverra_admin_auth");
    router.push("/admin/login");
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <span className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></span>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-grow pt-28 pb-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full flex flex-col">
        {/* Header Title with Logout */}
        <div className="flex justify-between items-center mb-10 pb-4 border-b border-outline-variant/15">
          <div className="space-y-1">
            <h1 className="font-display-lg text-[32px] md:text-headline-lg text-secondary">
              Order Receiving Panel
            </h1>
            <p className="font-body-md text-[13px] text-on-surface-variant">
              Manage client transactions, delivery status, and custom shipping details.
            </p>
          </div>
          <button
            onClick={handleAdminLogout}
            className="border border-outline-variant hover:bg-error-container/10 hover:text-error text-on-surface-variant font-label-md text-[11px] uppercase tracking-widest px-5 py-2.5 rounded transition-all duration-300 active:scale-95 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            Logout Admin
          </button>
        </div>

        {isLoading ? (
          <div className="flex-grow flex items-center justify-center py-20">
            <span className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></span>
          </div>
        ) : orders.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            
            {/* LEFT SIDE: ORDERS LIST */}
            <div className="lg:col-span-5 border border-outline-variant/10 rounded-lg overflow-hidden bg-surface-container-low max-h-[70vh] overflow-y-auto">
              <div className="bg-surface-container p-4 border-b border-outline-variant/10">
                <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
                  Orders Feed ({orders.length})
                </span>
              </div>
              <div className="divide-y divide-outline-variant/10">
                {orders.map((order) => {
                  const isSelected = selectedOrder?.orderId === order.orderId;
                  const dateStr = new Date(order.createdAt).toLocaleDateString("en-IN", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                  });

                  return (
                    <button
                      key={order.orderId}
                      onClick={() => setSelectedOrder(order)}
                      className={`w-full p-5 text-left transition-colors flex flex-col gap-2 ${
                        isSelected 
                          ? "bg-surface-container" 
                          : "hover:bg-surface-container/40"
                      }`}
                    >
                      <div className="flex justify-between items-baseline">
                        <span className="font-mono text-[13px] text-secondary font-bold">
                          #{order.orderId.slice(-8)}
                        </span>
                        <span className="text-[11px] text-on-surface-variant/70">
                          {dateStr}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-baseline mt-1">
                        <span className="text-body-md text-on-surface-variant text-[14px]">
                          {order.customer.name}
                        </span>
                        <span className="text-secondary font-semibold font-label-md text-[14px]">
                          ₹{order.amount.toLocaleString("en-IN")}
                        </span>
                      </div>

                      {/* Status badges */}
                      <span className={`self-start text-[10px] font-label-md uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        order.status === "Pending" ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" :
                        order.status === "Processing" ? "bg-blue-500/10 text-blue-500 border border-blue-500/20" :
                        order.status === "Shipped" ? "bg-indigo-500/10 text-indigo-500 border border-indigo-500/20" :
                        "bg-green-500/10 text-green-500 border border-green-500/20"
                      }`}>
                        {order.status}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT SIDE: SELECTED ORDER DETAILS */}
            <div className="lg:col-span-7 border border-outline-variant/10 rounded-lg bg-surface-container-low p-8 space-y-8">
              {selectedOrder ? (
                <>
                  {/* Order title header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-outline-variant/10 pb-6 gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-headline-md text-[20px] text-secondary font-bold font-mono">
                          Order #{selectedOrder.orderId}
                        </span>
                      </div>
                      <p className="text-[12px] text-on-surface-variant">
                        Placed on {new Date(selectedOrder.createdAt).toLocaleString("en-IN")}
                      </p>
                    </div>

                    {/* Status updater */}
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-label-md uppercase tracking-wider text-on-surface-variant">Status:</span>
                      <select
                        disabled={isUpdating}
                        value={selectedOrder.status}
                        onChange={(e) => handleStatusChange(selectedOrder.orderId, e.target.value)}
                        className="bg-surface-container border border-outline-variant/20 font-label-md text-label-md uppercase py-2 px-4 rounded text-on-surface focus:outline-none focus:border-primary cursor-pointer disabled:opacity-50"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>
                  </div>

                  {/* Customer Information Grid */}
                  <div className="space-y-4">
                    <h3 className="font-label-md text-label-md uppercase tracking-widest text-primary">
                      Customer & Shipping Details
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-[14px]">
                      <div className="space-y-1">
                        <span className="text-on-surface-variant text-[12px] block">Name</span>
                        <span className="text-secondary font-semibold">{selectedOrder.customer.name}</span>
                      </div>
                      <div className="space-y-1">
                        <span className="text-on-surface-variant text-[12px] block">Phone Contact</span>
                        <a href={`tel:${selectedOrder.customer.phone}`} className="text-primary hover:underline font-semibold font-mono">
                          {selectedOrder.customer.phone}
                        </a>
                      </div>
                      <div className="space-y-1">
                        <span className="text-on-surface-variant text-[12px] block">Email Address</span>
                        <a href={`mailto:${selectedOrder.customer.email}`} className="text-primary hover:underline font-semibold">
                          {selectedOrder.customer.email}
                        </a>
                      </div>
                      <div className="space-y-1">
                        <span className="text-on-surface-variant text-[12px] block">Transaction Reference ID</span>
                        <span className="text-secondary font-mono">{selectedOrder.paymentId}</span>
                      </div>
                      <div className="space-y-1 sm:col-span-2 border-t border-outline-variant/5 pt-3">
                        <span className="text-on-surface-variant text-[12px] block">Delivery Address</span>
                        <p className="text-secondary leading-relaxed font-semibold">
                          {selectedOrder.customer.address}, {selectedOrder.customer.city}, {selectedOrder.customer.state} - {selectedOrder.customer.pinCode}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Ordered Items List */}
                  <div className="space-y-4">
                    <h3 className="font-label-md text-label-md uppercase tracking-widest text-primary">
                      Items Ordered
                    </h3>
                    <div className="divide-y divide-outline-variant/10 border border-outline-variant/10 rounded overflow-hidden">
                      {selectedOrder.items.map((item) => (
                        <div key={`${item.product.id}-${item.finish}`} className="flex items-center gap-4 p-4 bg-surface-container-low/40">
                          {/* thumb */}
                          <div className="w-12 h-12 bg-surface-dim rounded flex items-center justify-center shrink-0 border border-outline-variant/5">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="max-h-[85%] max-w-[85%] object-contain"
                            />
                          </div>
                          {/* name finish */}
                          <div className="flex-grow min-w-0">
                            <p className="text-[14px] text-secondary font-semibold truncate">{item.product.name}</p>
                            <p className="text-[11px] text-on-surface-variant uppercase tracking-wider font-mono">{item.finish}</p>
                          </div>
                          {/* price quantities */}
                          <div className="text-right text-[14px]">
                            <p className="text-secondary font-semibold">₹{(item.product.price * item.quantity).toLocaleString("en-IN")}</p>
                            <p className="text-[12px] text-on-surface-variant">Qty {item.quantity} &times; ₹{item.product.price.toLocaleString("en-IN")}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Final Calculation */}
                  <div className="border-t border-outline-variant/10 pt-6 flex justify-between items-baseline">
                    <span className="font-label-md text-label-md uppercase tracking-widest text-secondary">
                      Total Transaction Amount
                    </span>
                    <span className="text-[24px] font-title-lg text-secondary font-bold">
                      ₹{selectedOrder.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </>
              ) : (
                <div className="text-center py-20 text-on-surface-variant">
                  Select an order from the list to display details.
                </div>
              )}
            </div>

          </div>
        ) : (
          <div className="text-center py-40 border border-outline-variant/10 rounded-lg bg-surface-container-low space-y-4">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant/30">receipt_long</span>
            <h2 className="font-headline-lg text-headline-lg text-secondary">No Orders Placed Yet</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mx-auto">
              Any client checkouts completed via the Razorpay payment gateway will appear here dynamically in real-time.
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
