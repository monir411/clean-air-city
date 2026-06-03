import { NextResponse } from "next/server";
import { sql, initDatabase } from "@/lib/db";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "cleancity-super-secret-jwt-key-2026";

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

export async function GET() {
  try {
    await initDatabase();
    const zones = await sql`SELECT * FROM caz_zones ORDER BY name ASC;`;
    return NextResponse.json(zones);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch zones" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    if (!(await verifyAdmin())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      id,
      name,
      location,
      type,
      class: zoneClass,
      dailyFee,
      affectedVehicles,
      compliantVehicles,
      hours,
      description,
      subtitle,
      exemptionNotes,
    } = body;

    if (!id || !name || !location || !type || !zoneClass || !dailyFee) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await sql`
      INSERT INTO caz_zones (id, name, location, type, class, daily_fee, affected_vehicles, compliant_vehicles, hours, description, subtitle, exemption_notes, is_active)
      VALUES (${id}, ${name}, ${location}, ${type}, ${zoneClass}, ${dailyFee}, ${affectedVehicles || []}, ${compliantVehicles || []}, ${hours || "24/7"}, ${description || ""}, ${subtitle || ""}, ${exemptionNotes || ""}, true);
    `;

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create zone" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    if (!(await verifyAdmin())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      id,
      name,
      location,
      type,
      class: zoneClass,
      daily_fee,
      affected_vehicles,
      compliant_vehicles,
      hours,
      description,
      subtitle,
      exemption_notes,
      is_active,
    } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing zone id" }, { status: 400 });
    }

    await sql`
      UPDATE caz_zones 
      SET name = ${name}, location = ${location}, type = ${type}, class = ${zoneClass}, daily_fee = ${daily_fee}, 
          affected_vehicles = ${affected_vehicles}, compliant_vehicles = ${compliant_vehicles}, hours = ${hours}, 
          description = ${description}, subtitle = ${subtitle}, exemption_notes = ${exemption_notes}, is_active = ${is_active === undefined ? true : is_active}
      WHERE id = ${id};
    `;

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update zone" }, { status: 500 });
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
      return NextResponse.json({ error: "Missing zone id" }, { status: 400 });
    }

    await sql`DELETE FROM caz_zones WHERE id = ${id};`;
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete zone" }, { status: 500 });
  }
}
