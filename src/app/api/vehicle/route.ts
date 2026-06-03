import { NextResponse } from "next/server";

function getDeterministicIndex(str: string, length: number): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % length;
}

export async function POST(request: Request) {
  try {
    const { registrationNumber } = await request.json();

    if (!registrationNumber) {
      return NextResponse.json({ error: "Registration number is required" }, { status: 400 });
    }

    // Sanitize registration number (remove spaces and non-alphanumeric characters)
    const cleanReg = registrationNumber.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

    if (cleanReg.length < 2) {
      return NextResponse.json({ error: "Invalid registration number format. Must be at least 2 characters." }, { status: 400 });
    }

    // Determine vehicle category deterministically based on the first letter of registration number:
    // M -> Motorcycle
    // V -> Van
    // H -> HGV
    // Others -> Car
    const firstChar = cleanReg.charAt(0);
    
    let make = "FORD";
    let colour = "BLUE";
    let fuelType = "PETROL";
    let typeApproval = "M1";
    let revenueWeight = 1600;
    let wheelplan = "2-AXLE-RIGID BODY";

    if (firstChar === "M") {
      // Motorcycle
      const motorcycleMakes = ["HONDA", "YAMAHA", "SUZUKI", "KAWASAKI", "HARLEY-DAVIDSON"];
      const motorcycleColours = ["BLACK", "RED", "BLUE", "SILVER"];
      make = motorcycleMakes[getDeterministicIndex(cleanReg, motorcycleMakes.length)];
      colour = motorcycleColours[getDeterministicIndex(cleanReg + "col", motorcycleColours.length)];
      fuelType = "PETROL";
      typeApproval = "L3";
      revenueWeight = 200;
      wheelplan = "2 WHEEL";
    } else if (firstChar === "V") {
      // Van
      const vanMakes = ["FORD", "MERCEDES-BENZ", "VAUXHALL", "VOLKSWAGEN", "PEUGEOT"];
      const vanColours = ["WHITE", "SILVER", "GREY", "BLACK"];
      make = vanMakes[getDeterministicIndex(cleanReg, vanMakes.length)];
      colour = vanColours[getDeterministicIndex(cleanReg + "col", vanColours.length)];
      fuelType = "DIESEL";
      typeApproval = "N1";
      revenueWeight = 2800;
      wheelplan = "2-AXLE-RIGID BODY";
    } else if (firstChar === "H") {
      // HGV
      const hgvMakes = ["SCANIA", "VOLVO", "DAF", "MERCEDES-BENZ", "MAN"];
      const hgvColours = ["RED", "BLUE", "WHITE", "YELLOW"];
      make = hgvMakes[getDeterministicIndex(cleanReg, hgvMakes.length)];
      colour = hgvColours[getDeterministicIndex(cleanReg + "col", hgvColours.length)];
      fuelType = "DIESEL";
      typeApproval = "N3";
      revenueWeight = 7500;
      wheelplan = "3-AXLE-RIGID BODY";
    } else {
      // Car
      const carMakes = ["FORD", "TOYOTA", "VOLKSWAGEN", "BMW", "MERCEDES-BENZ", "AUDI", "TESLA", "NISSAN"];
      const carColours = ["BLACK", "WHITE", "GREY", "SILVER", "BLUE", "RED"];
      const carFuels = ["PETROL", "DIESEL", "ELECTRIC", "HYBRID"];
      make = carMakes[getDeterministicIndex(cleanReg, carMakes.length)];
      colour = carColours[getDeterministicIndex(cleanReg + "col", carColours.length)];
      fuelType = carFuels[getDeterministicIndex(cleanReg + "fuel", carFuels.length)];
      typeApproval = "M1";
      revenueWeight = 1600;
      wheelplan = "2-AXLE-RIGID BODY";
    }

    const mockData = {
      registrationNumber: cleanReg,
      taxStatus: "Taxed",
      taxDueDate: "2027-01-01",
      motStatus: "Valid",
      make: make,
      yearOfManufacture: 2018 + (getDeterministicIndex(cleanReg + "year", 6)), // 2018-2023
      engineCapacity: fuelType === "ELECTRIC" ? 0 : 1200 + (getDeterministicIndex(cleanReg + "eng", 9) * 100),
      co2Emissions: fuelType === "ELECTRIC" ? 0 : 90 + (getDeterministicIndex(cleanReg + "co2", 7) * 10),
      fuelType: fuelType,
      markedForExport: false,
      colour: colour,
      typeApproval: typeApproval,
      revenueWeight: revenueWeight,
      wheelplan: wheelplan,
      motExpiryDate: "2027-02-15"
    };

    return NextResponse.json(mockData);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
