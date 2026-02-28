
'use client';

/**
 * @fileOverview LogiFlow Mock API and Data Layer.
 * Provides rich data persistence via LocalStorage and simulates backend operations.
 */

export const stateFlow: Record<string, string[]> = {
  Draft: ["ReadyForPickup"],
  ReadyForPickup: ["InTransit", "Canceled"],
  InTransit: ["Delayed", "OutForDelivery", "Delivered"],
  Delayed: ["InTransit"],
  OutForDelivery: ["Delivered"],
  Delivered: [],
  Canceled: []
};

const CITIES = ["Nagpur", "Pune", "Mumbai", "Wardha", "Nashik", "Raipur", "Hyderabad", "Indore", "Bhopal", "Surat"];
const MATERIALS = ["Steel", "Cement", "Coal", "Iron Ore", "Fly Ash", "Fertilizer", "Sand", "Gravel", "Chemicals", "Rice"];
const VEH_TYPES = ["Tipper", "Trailer", "Container", "Taurus", "Hyva", "Flatbed"];
const MAKES = ["Tata", "Ashok Leyland", "Eicher", "BharatBenz", "Mahindra"];
const PRIORITY = ["Low", "Medium", "High", "Critical"];
const TICKET_TYPE = ["Breakdown", "Tyre", "Battery", "Service", "Accident"];
const DR_NAMES = ["Amit", "Rahul", "Suresh", "Rakesh", "Vijay", "Akash", "Kiran", "Prakash", "Ganesh", "Sunil"];

function safeJsonParse(value: string | null, fallback: any) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function addDaysISO(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export function genVehicle(i: number) {
  const rto = pick(["MH", "CG", "MP", "GJ", "TS"]);
  return {
    id: `VH-${100 + i}`,
    regNo: `${rto}${randInt(10, 99)}AB${randInt(1000, 9999)}`,
    type: pick(VEH_TYPES),
    make: pick(MAKES),
    status: pick(["Active", "Active", "Maintenance", "Idle"]),
    odometerKm: randInt(50000, 300000),
    insurance: addDaysISO(randInt(-30, 300)),
    permit: addDaysISO(randInt(10, 500)),
    location: pick(CITIES)
  };
}

export function genDriver(i: number) {
  return {
    id: `DR-${100 + i}`,
    name: `${pick(DR_NAMES)} ${pick(["Patil", "Sharma", "Singh", "Yadav"])}`,
    phone: `9${randInt(100000000, 999999999)}`,
    status: pick(["Available", "On Trip", "Off Duty"]),
    rating: (3 + Math.random() * 2).toFixed(1)
  };
}

export function genTrip(i: number, vehicles: any[], drivers: any[]) {
  const v = pick(vehicles);
  const d = pick(drivers);
  const status = pick(["InTransit", "ReadyForPickup", "Draft", "Delayed"]);
  return {
    id: `TRP-${1000 + i}`,
    client: pick(["Raj Industries", "Zenith Steel", "Prime Traders", "Om Logistics"]),
    pickup: pick(CITIES),
    drop: pick(CITIES),
    status,
    vehicleReg: v?.regNo,
    vehicleId: v?.id,
    driverName: d?.name,
    driverId: d?.id,
    expectedFuelL: randInt(100, 300),
    actualFuelL: status === "Delayed" ? randInt(320, 400) : randInt(100, 320),
    revenue: randInt(15000, 85000),
    gps: { 
      lat: 21.1458 + (Math.random() - 0.5) * 0.5, 
      lng: 79.0882 + (Math.random() - 0.5) * 0.5, 
      speed: status === "InTransit" ? randInt(40, 80) : 0 
    },
    lastUpdate: new Date().toLocaleString()
  };
}

export function genInventory(i: number) {
  return {
    id: `INV-${500 + i}`,
    sku: `SKU-${1000 + i}`,
    name: pick(MATERIALS),
    quantity: randInt(100, 5000),
    unit: pick(["MT", "Kg", "Units", "Barrels"]),
    warehouse: pick(["Central Nagpur", "West Mumbai", "South Pune", "East Raipur"]),
    status: pick(["In Stock", "In Stock", "Low Stock", "Out of Stock"])
  };
}

export const logiFlowApi = {
  getTrips: () => safeJsonParse(localStorage.getItem("trips"), []),
  getVehicles: () => safeJsonParse(localStorage.getItem("vehicles"), []),
  getDrivers: () => safeJsonParse(localStorage.getItem("drivers"), []),
  getTickets: () => safeJsonParse(localStorage.getItem("tickets"), []),
  getAudit: () => safeJsonParse(localStorage.getItem("audit"), []),
  getInventory: () => safeJsonParse(localStorage.getItem("inventory"), []),
  
  updateTrip: (id: string, patch: any) => {
    const trips = safeJsonParse(localStorage.getItem("trips"), []);
    const updated = trips.map((t: any) => t.id === id ? { ...t, ...patch, lastUpdate: new Date().toLocaleString() } : t);
    localStorage.setItem("trips", JSON.stringify(updated));
    return updated;
  },

  createTicket: (data: any) => {
    const tickets = safeJsonParse(localStorage.getItem("tickets"), []);
    const ticket = { id: `TKT-${2000 + tickets.length}`, status: "Open", createdOn: new Date().toISOString().slice(0, 10), ...data };
    tickets.unshift(ticket);
    localStorage.setItem("tickets", JSON.stringify(tickets));
    return tickets;
  },

  logAudit: (data: any) => {
    const audit = safeJsonParse(localStorage.getItem("audit"), []);
    const entry = { id: `AUD-${Date.now()}`, time: new Date().toLocaleString(), ...data };
    audit.unshift(entry);
    localStorage.setItem("audit", JSON.stringify(audit));
    return audit;
  },

  ensureSeed: () => {
    if (!localStorage.getItem("vehicles")) {
      const v = Array.from({ length: 25 }).map((_, i) => genVehicle(i));
      const d = Array.from({ length: 20 }).map((_, i) => genDriver(i));
      const t = Array.from({ length: 40 }).map((_, i) => genTrip(i, v, d));
      const inv = Array.from({ length: 15 }).map((_, i) => genInventory(i));
      localStorage.setItem("vehicles", JSON.stringify(v));
      localStorage.setItem("drivers", JSON.stringify(d));
      localStorage.setItem("trips", JSON.stringify(t));
      localStorage.setItem("inventory", JSON.stringify(inv));
      localStorage.setItem("audit", JSON.stringify([]));
      localStorage.setItem("tickets", JSON.stringify([]));
    }
  }
};
