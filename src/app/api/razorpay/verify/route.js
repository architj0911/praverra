import { NextResponse } from "next/server";
import crypto from "crypto";
import fs from "fs";
import path from "path";

const ordersFilePath = path.join(process.cwd(), "src/data/orders.json");

export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature,
      isMock,
      // Checkout metadata
      items,
      amount,
      customerDetails
    } = body;

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    let isSignatureValid = false;

    if (!isMock && keySecret) {
      // Perform live signature verification
      const sign = razorpay_order_id + "|" + razorpay_payment_id;
      const expectedSign = crypto
        .createHmac("sha256", keySecret)
        .update(sign.toString())
        .digest("hex");

      if (expectedSign === razorpay_signature) {
        isSignatureValid = true;
      }
    } else {
      // Mock validation passes automatically
      isSignatureValid = true;
    }

    if (!isSignatureValid) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    // Process Order Log Persistence
    if (!fs.existsSync(ordersFilePath)) {
      fs.writeFileSync(ordersFilePath, JSON.stringify([]));
    }

    const orders = JSON.parse(fs.readFileSync(ordersFilePath, "utf8"));

    const newOrder = {
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id || `pay_mock_${Math.random().toString(36).substr(2, 9)}`,
      items: items || [],
      amount: amount || 0,
      customer: customerDetails || {},
      status: "Pending", // Pending, Processing, Shipped, Delivered
      createdAt: new Date().toISOString()
    };

    orders.push(newOrder);
    fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2));

    console.log(`[ORDER] Placed order ${razorpay_order_id} successfully for customer ${newOrder.customer.name}`);

    return NextResponse.json({
      success: true,
      message: "Payment verified and order created successfully",
      orderId: razorpay_order_id
    });
  } catch (error) {
    console.error("Payment verification failed:", error);
    return NextResponse.json({ error: "Order placement failed" }, { status: 500 });
  }
}
