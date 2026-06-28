import { NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST(request) {
  try {
    const { amount, currency = "INR" } = await request.json();
    if (!amount) {
      return NextResponse.json({ error: "Amount is required" }, { status: 400 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    // Razorpay amount is in paise (1 INR = 100 Paise)
    const amountInPaise = Math.round(amount * 100);

    if (keyId && keySecret) {
      // Live / Sandbox Razorpay Integration
      const razorpay = new Razorpay({
        key_id: keyId,
        key_secret: keySecret,
      });

      const options = {
        amount: amountInPaise,
        currency,
        receipt: `receipt_${Math.random().toString(36).substring(2, 9)}`,
      };

      const order = await razorpay.orders.create(options);

      return NextResponse.json({
        success: true,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        isMock: false,
        keyId: keyId // client needs keyId to load checkout widget
      });
    } else {
      // Mock Payment Flow
      const mockOrderId = `order_mock_${Math.random().toString(36).substr(2, 9)}${Math.random().toString(36).substr(2, 9)}`;
      console.log(`[PAYMENT] Created MOCK Razorpay Order ${mockOrderId} for amount ₹${amount}`);

      return NextResponse.json({
        success: true,
        orderId: mockOrderId,
        amount: amountInPaise,
        currency,
        isMock: true,
        keyId: "rzp_test_mockKey12345"
      });
    }
  } catch (error) {
    console.error("Razorpay order creation failed:", error);
    return NextResponse.json({ error: "Failed to create payment order" }, { status: 500 });
  }
}
