import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const ordersFilePath = path.join(process.cwd(), "src/data/orders.json");

// Helper to sanitize and match phone numbers
function matchPhone(phone1, phone2) {
  if (!phone1 || !phone2) return false;
  // Strip all non-digit characters
  const p1 = String(phone1).replace(/\D/g, "");
  const p2 = String(phone2).replace(/\D/g, "");
  
  if (p1 === p2) return true;
  
  // Match last 10 digits to allow for +91, 0 prefixes
  if (p1.length >= 10 && p2.length >= 10) {
    return p1.slice(-10) === p2.slice(-10);
  }
  
  return false;
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const phone = searchParams.get("phone");

    if (!phone) {
      return NextResponse.json({ error: "Phone parameter is required" }, { status: 400 });
    }

    if (!fs.existsSync(ordersFilePath)) {
      return NextResponse.json({ success: true, orders: [] });
    }

    const allOrders = JSON.parse(fs.readFileSync(ordersFilePath, "utf8"));
    
    // Filter orders matching the phone number
    const userOrders = allOrders.filter(order => {
      const orderPhone = order.customer ? order.customer.phone : null;
      return matchPhone(orderPhone, phone);
    });

    // Sort by latest order first
    userOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return NextResponse.json({ success: true, orders: userOrders });
  } catch (error) {
    console.error("Failed to read user orders:", error);
    return NextResponse.json({ error: "Failed to load orders" }, { status: 500 });
  }
}
