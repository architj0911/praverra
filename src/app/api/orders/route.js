import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const ordersFilePath = path.join(process.cwd(), "src/data/orders.json");

// Read helper
function getOrders() {
  if (!fs.existsSync(ordersFilePath)) {
    fs.writeFileSync(ordersFilePath, JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync(ordersFilePath, "utf8"));
}

// Write helper
function saveOrders(orders) {
  fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2));
}

export async function GET(request) {
  try {
    const orders = getOrders();
    // Return sorted orders (latest first)
    orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return NextResponse.json({ success: true, orders });
  } catch (error) {
    console.error("Failed to read orders:", error);
    return NextResponse.json({ error: "Failed to load orders" }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { orderId, status } = await request.json();
    if (!orderId || !status) {
      return NextResponse.json({ error: "orderId and status are required" }, { status: 400 });
    }

    const orders = getOrders();
    const orderIndex = orders.findIndex(o => o.orderId === orderId);

    if (orderIndex === -1) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    orders[orderIndex].status = status;
    saveOrders(orders);

    console.log(`[ORDER] Updated status of order ${orderId} to ${status}`);

    return NextResponse.json({
      success: true,
      message: `Order status updated to ${status} successfully`
    });
  } catch (error) {
    console.error("Failed to update order status:", error);
    return NextResponse.json({ error: "Failed to update order status" }, { status: 500 });
  }
}
