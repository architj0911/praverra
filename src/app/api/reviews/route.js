import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { supabase } from "@/lib/supabaseClient";

const reviewsFilePath = path.join(process.cwd(), "src/data/reviews.json");
const ordersFilePath = path.join(process.cwd(), "src/data/orders.json");

// Helper to load reviews safely
function getLocalReviews() {
  try {
    if (!fs.existsSync(reviewsFilePath)) {
      try {
        fs.writeFileSync(reviewsFilePath, JSON.stringify([]));
      } catch (writeErr) {
        console.warn("[REVIEWS] Could not write initial reviews.json (expected in read-only environments):", writeErr.message);
      }
    }
    return JSON.parse(fs.readFileSync(reviewsFilePath, "utf8"));
  } catch (err) {
    console.warn("[REVIEWS] Failed to read local reviews file:", err.message);
    return [];
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");
    const email = searchParams.get("email");

    if (!productId) {
      return NextResponse.json({ error: "productId is required" }, { status: 400 });
    }

    let allReviews = [];

    // Try to fetch from Supabase first
    try {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .eq("product_id", productId);

      if (error) {
        console.warn("[REVIEWS] Supabase query failed, falling back to local reviews:", error.message);
        throw error;
      }

      if (data) {
        // Map database columns to code keys
        allReviews = data.map(r => ({
          id: r.id,
          productId: r.product_id,
          userName: r.user_name,
          userEmail: r.user_email,
          rating: r.rating,
          title: r.title,
          comment: r.comment,
          createdAt: r.created_at
        }));
      }
    } catch (dbError) {
      // Fallback to local file
      const localAll = getLocalReviews();
      allReviews = localAll.filter(r => r.productId === productId);
    }

    // Compute averages
    const totalCount = allReviews.length;
    const totalStars = allReviews.reduce((sum, r) => sum + r.rating, 0);
    const averageRating = totalCount > 0 ? parseFloat((totalStars / totalCount).toFixed(1)) : 0;

    // Sort by latest reviews first
    allReviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Can review check
    let canReview = true;
    if (email) {
      const hasReviewed = allReviews.some(r => r.userEmail?.toLowerCase()?.trim() === email.toLowerCase().trim());
      if (hasReviewed) {
        canReview = false;
      }
    }

    return NextResponse.json({
      success: true,
      reviews: allReviews,
      averageRating,
      totalCount,
      canReview
    });
  } catch (error) {
    console.error("Failed to load reviews:", error);
    return NextResponse.json({ error: "Failed to load reviews" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { productId, rating, title, comment, email, name } = body;

    if (!productId || !rating || !title || !comment || !email) {
      return NextResponse.json({ error: "Missing required review fields" }, { status: 400 });
    }

    const parsedRating = parseInt(rating);
    if (isNaN(parsedRating) || parsedRating < 1 || parsedRating > 5) {
      return NextResponse.json({ error: "Rating must be an integer between 1 and 5" }, { status: 400 });
    }

    let hasReviewed = false;

    // Prevent duplicate reviews: check Supabase database first
    try {
      const { data, error } = await supabase
        .from("reviews")
        .select("id")
        .eq("product_id", productId)
        .eq("user_email", email.toLowerCase().trim());

      if (error) {
        throw error;
      }
      if (data && data.length > 0) {
        hasReviewed = true;
      }
    } catch (dbError) {
      console.warn("[REVIEWS] Supabase duplicate check failed, checking local fallback:", dbError.message);
      // Fallback to checking local reviews
      const localAll = getLocalReviews();
      hasReviewed = localAll.some(
        r => r.productId === productId && r.userEmail?.toLowerCase()?.trim() === email.toLowerCase().trim()
      );
    }

    if (hasReviewed) {
      return NextResponse.json({ error: "You have already reviewed this product." }, { status: 400 });
    }

    // Create review object
    const newReview = {
      id: "rev_" + Math.random().toString(36).substr(2, 9),
      productId,
      userName: name || "Verified Buyer",
      userEmail: email.toLowerCase().trim(),
      rating: parsedRating,
      title: title.trim(),
      comment: comment.trim(),
      createdAt: new Date().toISOString()
    };

    // Save to local file (wrap in try-catch so it won't crash in read-only environments like Vercel)
    try {
      const localAll = getLocalReviews();
      localAll.push(newReview);
      fs.writeFileSync(reviewsFilePath, JSON.stringify(localAll, null, 2));
    } catch (fsError) {
      console.warn("[REVIEWS] Local file write failed (expected on read-only environments like Vercel):", fsError.message);
    }

    // Save to Supabase for permanent storage in production
    try {
      const { error } = await supabase
        .from("reviews")
        .insert([{
          id: newReview.id,
          product_id: newReview.productId,
          user_name: newReview.userName,
          user_email: newReview.userEmail,
          rating: newReview.rating,
          title: newReview.title,
          comment: newReview.comment,
          created_at: newReview.createdAt
        }]);

      if (error) {
        console.error("[REVIEWS] Failed to save review to Supabase:", error.message);
      } else {
        console.log(`[REVIEWS] Saved review for ${productId} to Supabase successfully.`);
      }
    } catch (dbErr) {
      console.error("[REVIEWS] Database insertion error:", dbErr);
    }

    console.log(`[REVIEWS] Posted review for ${productId} by ${newReview.userName}`);

    return NextResponse.json({
      success: true,
      message: "Review submitted successfully"
    });
  } catch (error) {
    console.error("Failed to submit review:", error);
    return NextResponse.json({ error: "Failed to submit review" }, { status: 500 });
  }
}
