import { NextResponse } from "next/server";
import { sql, initDatabase } from "@/lib/db";
import Stripe from "stripe";

const STRIPE_SECRET = process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY || "";
const stripe = new Stripe(STRIPE_SECRET);

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get("session_id");

    if (!sessionId) {
      return NextResponse.json({ error: "Missing session_id query parameter" }, { status: 400 });
    }

    if (!STRIPE_SECRET) {
      return NextResponse.json({ error: "Stripe configuration is missing on server" }, { status: 500 });
    }

    // 1. Retrieve Stripe session details
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return NextResponse.json({ error: "Payment has not been completed" }, { status: 400 });
    }

    const txId = session.client_reference_id;
    if (!txId) {
      return NextResponse.json({ error: "Stripe Checkout Session is missing client_reference_id" }, { status: 400 });
    }

    // 2. Initialize database and update transaction status
    await initDatabase();
    
    // Update the transaction in database to 'Settle Completed'
    await sql`
      UPDATE transactions 
      SET status = 'Settle Completed' 
      WHERE id = ${txId};
    `;

    // Fetch the updated transaction along with the zone name
    const txRecords = await sql`
      SELECT t.*, z.name as zone_name 
      FROM transactions t
      LEFT JOIN caz_zones z ON t.zone_id = z.id
      WHERE t.id = ${txId};
    `;

    if (txRecords.length === 0) {
      return NextResponse.json({ error: "Transaction record not found in database" }, { status: 404 });
    }

    return NextResponse.json({ success: true, transaction: txRecords[0] });
  } catch (error: any) {
    console.error("Stripe Verification Route Error:", error);
    return NextResponse.json({ error: error.message || "Verification failed" }, { status: 500 });
  }
}
