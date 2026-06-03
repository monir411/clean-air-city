import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not defined.");
}

export const sql = neon(process.env.DATABASE_URL);

export async function initDatabase() {
  try {
    // 1. Create zones table if it doesn't exist
    await sql`
      CREATE TABLE IF NOT EXISTS caz_zones (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        location VARCHAR(100) NOT NULL,
        type VARCHAR(50) NOT NULL,
        class VARCHAR(10) NOT NULL,
        daily_fee VARCHAR(20) NOT NULL,
        affected_vehicles TEXT[] NOT NULL,
        compliant_vehicles TEXT[] NOT NULL,
        hours VARCHAR(100) NOT NULL,
        description TEXT NOT NULL,
        subtitle TEXT NOT NULL,
        exemption_notes TEXT NOT NULL,
        is_active BOOLEAN DEFAULT TRUE NOT NULL
      );
    `;

    // 2. Create transactions table if it doesn't exist
    await sql`
      CREATE TABLE IF NOT EXISTS transactions (
        id VARCHAR(100) PRIMARY KEY,
        registration_number VARCHAR(20) NOT NULL,
        vehicle_make VARCHAR(100),
        vehicle_colour VARCHAR(50),
        vehicle_fuel_type VARCHAR(50),
        vehicle_type VARCHAR(50) NOT NULL,
        zone_id VARCHAR(100),
        dates TEXT[] NOT NULL,
        email VARCHAR(255) NOT NULL,
        subtotal NUMERIC(10, 2) NOT NULL,
        service_fee NUMERIC(10, 2) NOT NULL,
        grand_total NUMERIC(10, 2) NOT NULL,
        status VARCHAR(50) DEFAULT 'Pending' NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      );
    `;

    // 3. Seed default Clean Air Zones if table is empty
    const zonesCountResult = await sql`SELECT COUNT(*) as count FROM caz_zones;`;
    const count = parseInt(zonesCountResult[0].count);

    if (count === 0) {
      console.log("Seeding default Clean Air Zones into Neon PostgreSQL database...");

      const defaultZones = [
        {
          id: "bath-caz",
          name: "Bath",
          location: "City Centre Area",
          type: "Clean Air Zone",
          class: "C",
          daily_fee: "£9.00",
          affected_vehicles: [
            "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
            "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
            "Non-compliant Taxis, Buses & HGVs"
          ],
          compliant_vehicles: [
            "Diesel cars, vans and motorcycles meeting Euro 6 standards",
            "Petrol cars, vans and motorcycles meeting Euro 4 standards",
            "Fully compliant or electric vehicles"
          ],
          hours: "24/7, 365 days a year",
          description: "The Bath Clean Air Zone sits across the city's celebrated historic core and the busy roads that feed into it. The scheme protects Bath's character while making a measurable improvement to the air locals and visitors breathe.",
          subtitle: "Wraps around Bath's heritage centre and the principal approach roads.",
          exemption_notes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
        },
        {
          id: "birmingham-caz",
          name: "Birmingham",
          location: "City Centre Area",
          type: "Clean Air Zone",
          class: "D",
          daily_fee: "£8.00",
          affected_vehicles: [
            "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
            "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
            "Non-compliant Taxis, Buses & HGVs"
          ],
          compliant_vehicles: [
            "Diesel cars, vans and motorcycles meeting Euro 6 standards",
            "Petrol cars, vans and motorcycles meeting Euro 4 standards",
            "Fully compliant or electric vehicles"
          ],
          hours: "24/7, 365 days a year",
          description: "Birmingham's Clean Air Zone covers a wide expanse of the central city, with the A4040 forming its outer edge. The plan helps reduce harmful pollutants for everyone living, working or visiting.",
          subtitle: "Encloses the central area inside the A4040 ring road.",
          exemption_notes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
        },
        {
          id: "bradford-caz",
          name: "Bradford",
          location: "Central Streets Area",
          type: "Clean Air Zone",
          class: "C",
          daily_fee: "£9.00",
          affected_vehicles: [
            "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
            "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
            "Non-compliant Taxis, Buses & HGVs"
          ],
          compliant_vehicles: [
            "Diesel cars, vans and motorcycles meeting Euro 6 standards",
            "Petrol cars, vans and motorcycles meeting Euro 4 standards",
            "Fully compliant or electric vehicles"
          ],
          hours: "24/7, 365 days a year",
          description: "Bradford's Clean Air Zone was set up to take on poor air quality and rein in damaging exhaust output across the central streets and surrounding neighbourhoods.",
          subtitle: "Tackles exhaust pollution across Bradford's central streets.",
          exemption_notes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
        },
        {
          id: "bristol-caz",
          name: "Bristol",
          location: "City Centre Area",
          type: "Clean Air Zone",
          class: "D",
          daily_fee: "£9.00",
          affected_vehicles: [
            "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
            "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
            "Non-compliant Taxis, Buses & HGVs"
          ],
          compliant_vehicles: [
            "Diesel cars, vans and motorcycles meeting Euro 6 standards",
            "Petrol cars, vans and motorcycles meeting Euro 4 standards",
            "Fully compliant or electric vehicles"
          ],
          hours: "24/7, 365 days a year",
          description: "Bristol's Clean Air Zone runs across the city centre, delivering measurable reductions in vehicle pollution and helping bring fresher air to this lively urban hub.",
          subtitle: "Cleaner air for the busy heart of central Bristol.",
          exemption_notes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
        },
        {
          id: "portsmouth-caz",
          name: "Portsmouth",
          location: "Central Arteries Area",
          type: "Clean Air Zone",
          class: "B",
          daily_fee: "£10.00",
          affected_vehicles: [
            "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
            "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
            "Non-compliant Taxis, Buses & HGVs"
          ],
          compliant_vehicles: [
            "Diesel cars, vans and motorcycles meeting Euro 6 standards",
            "Petrol cars, vans and motorcycles meeting Euro 4 standards",
            "Fully compliant or electric vehicles"
          ],
          hours: "24/7, 365 days a year",
          description: "Portsmouth's Clean Air Zone concentrates on the key central arteries, working to lower vehicle emissions in one of the most compact and densely populated coastal cities in England.",
          subtitle: "Focuses on the main routes through central Portsmouth.",
          exemption_notes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
        },
        {
          id: "sheffield-caz",
          name: "Sheffield",
          location: "Inner Ring Road Area",
          type: "Clean Air Zone",
          class: "C",
          daily_fee: "£10.00",
          affected_vehicles: [
            "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
            "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
            "Non-compliant Taxis, Buses & HGVs"
          ],
          compliant_vehicles: [
            "Diesel cars, vans and motorcycles meeting Euro 6 standards",
            "Petrol cars, vans and motorcycles meeting Euro 4 standards",
            "Fully compliant or electric vehicles"
          ],
          hours: "24/7, 365 days a year",
          description: "Sheffield's Clean Air Zone takes direct aim at emission challenges, supporting the city's ongoing push toward sustainable growth and a greener future.",
          subtitle: "Cuts traffic emissions across Sheffield's busy urban core.",
          exemption_notes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
        },
        {
          id: "tyneside-caz",
          name: "Tyneside",
          location: "Newcastle and Gateshead Area",
          type: "Clean Air Zone",
          class: "C",
          daily_fee: "£12.50",
          affected_vehicles: [
            "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
            "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
            "Non-compliant Taxis, Buses & HGVs"
          ],
          compliant_vehicles: [
            "Diesel cars, vans and motorcycles meeting Euro 6 standards",
            "Petrol cars, vans and motorcycles meeting Euro 4 standards",
            "Fully compliant or electric vehicles"
          ],
          hours: "24/7, 365 days a year",
          description: "Operating across both Newcastle and Gateshead, the Tyneside Clean Air Zone is a joint initiative working to raise air quality standards throughout this key North East region.",
          subtitle: "A joint scheme stretching across Newcastle and Gateshead.",
          exemption_notes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
        }
      ];

      for (const zone of defaultZones) {
        await sql`
          INSERT INTO caz_zones (id, name, location, type, class, daily_fee, affected_vehicles, compliant_vehicles, hours, description, subtitle, exemption_notes, is_active)
          VALUES (${zone.id}, ${zone.name}, ${zone.location}, ${zone.type}, ${zone.class}, ${zone.daily_fee}, ${zone.affected_vehicles}, ${zone.compliant_vehicles}, ${zone.hours}, ${zone.description}, ${zone.subtitle}, ${zone.exemption_notes}, true);
        `;
      }
      console.log("Database seeded successfully!");
    }
  } catch (error) {
    console.error("Database initialization failed:", error);
  }
}
