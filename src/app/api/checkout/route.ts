import { NextResponse } from "next/server";
import { sql, initDatabase } from "@/lib/db";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import Stripe from "stripe";

const JWT_SECRET = process.env.JWT_SECRET || "cleancity-super-secret-jwt-key-2026";
const STRIPE_SECRET = process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY || "";

const stripe = new Stripe(STRIPE_SECRET);

async function verifyAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_session")?.value;
  if (!token) return false;
  try {
    jwt.verify(token, JWT_SECRET);
    return true;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    await initDatabase();
    const body = await request.json();
    const {
      registrationNumber,
      vehicleMake,
      vehicleColour,
      vehicleFuelType,
      vehicleType,
      zoneId,
      dates,
      email,
      subtotal,
      serviceFee,
      grandTotal,
      transactionId
    } = body;

    if (!registrationNumber || !zoneId || !dates || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (!STRIPE_SECRET) {
      return NextResponse.json({ error: "Stripe configuration is missing on server" }, { status: 500 });
    }

    const txId = transactionId || `TXN-${Math.floor(100000 + Math.random() * 900000)}-CC`;

    // 1. Log transaction as 'Pending' in database
    await sql`
      INSERT INTO transactions (id, registration_number, vehicle_make, vehicle_colour, vehicle_fuel_type, vehicle_type, zone_id, dates, email, subtotal, service_fee, grand_total, status)
      VALUES (${txId}, ${registrationNumber}, ${vehicleMake || null}, ${vehicleColour || null}, ${vehicleFuelType || null}, ${vehicleType}, ${zoneId}, ${dates}, ${email}, ${subtotal}, ${serviceFee}, ${grandTotal}, 'Pending');
    `;

    // 2. Resolve origin for checkout redirections
    const origin = request.headers.get("origin") || "http://localhost:3000";

    // 3. Create Stripe Checkout Session
    const subtotalPence = Math.round(Number(subtotal) * 100);
    const serviceFeePence = Math.round(Number(serviceFee) * 100);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "gbp",
            product_data: {
              name: `Clean Air Zone Fee (${registrationNumber})`,
              description: `Zone charge fee for travel on: ${dates.join(", ")}`,
            },
            unit_amount: subtotalPence,
          },
          quantity: 1,
        },
        {
          price_data: {
            currency: "gbp",
            product_data: {
              name: "CleanCityAir Service Fee",
              description: "Secure payment gateway processing and registry fee",
            },
            unit_amount: serviceFeePence,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      client_reference_id: txId,
      customer_email: email,
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout/cancel?session_id={CHECKOUT_SESSION_ID}`,
    });

    return NextResponse.json({ success: true, transactionId: txId, url: session.url });
  } catch (error: any) {
    console.error("Stripe Checkout Error:", error);
    return NextResponse.json({ error: error.message || "Failed to initiate Stripe Checkout Session" }, { status: 500 });
  }
}

export async function GET() {
  try {
    if (!(await verifyAdmin())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await initDatabase();
    const checkouts = await sql`
      SELECT t.*, z.name as zone_name 
      FROM transactions t
      LEFT JOIN caz_zones z ON t.zone_id = z.id
      ORDER BY t.created_at DESC;
    `;

    return NextResponse.json(checkouts);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch checkout logs" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    if (!(await verifyAdmin())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: "Missing checkout id or status" }, { status: 400 });
    }

    await sql`UPDATE transactions SET status = ${status} WHERE id = ${id};`;
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update checkout" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    if (!(await verifyAdmin())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing checkout id" }, { status: 400 });
    }

    await sql`DELETE FROM transactions WHERE id = ${id};`;
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete checkout record" }, { status: 500 });
  }
}
