export const DEMO_CITIES = [
  { id: "jaipur", name: "Jaipur" },
  { id: "delhi", name: "Delhi" },
  { id: "udaipur", name: "Udaipur" },
  { id: "ahmedabad", name: "Ahmedabad" },
  { id: "manali", name: "Manali" },
  { id: "mumbai", name: "Mumbai" },
  { id: "chandigarh", name: "Chandigarh" },
  { id: "agra", name: "Agra" },
];

const OPERATORS = ["Royal Travels", "GreenLine Express", "CityLink Bus", "Himalayan Coach", "Metro Voyager", "Sunrise Transit"];

const BUS_TYPES = ["AC Sleeper", "AC Seater", "Non-AC Seater", "Volvo AC Sleeper", "Electric AC Seater"];

function pad(n) {
  return String(n).padStart(2, "0");
}

export const generateTrips = (sourceId, sourceName, destId, destName, date) => {
  const trips = [];
  const baseHour = 5 + Math.floor(Math.random() * 18);
  for (let i = 0; i < 6; i++) {
    const depHour = (baseHour + i * 3) % 24;
    const depMin = Math.floor(Math.random() * 60);
    const depMinutes = depHour * 60 + depMin;
    const durHours = 4 + Math.floor(Math.random() * 7);
    const durMin = Math.floor(Math.random() * 60);
    const arrMinutes = (depMinutes + durHours * 60 + durMin) % (24 * 60);
    const arrHour = Math.floor(arrMinutes / 60);
    const arrMin = arrMinutes % 60;
    const busType = BUS_TYPES[i % BUS_TYPES.length];
    const operator = OPERATORS[i % OPERATORS.length];
    const fare = 499 + Math.floor(Math.random() * 800);
    const availableSeats = 3 + Math.floor(Math.random() * 28);
    trips.push({
      id: `DTRIP-${i + 1}`,
      travels: operator,
      busType,
      departureTime: `${pad(depHour)}:${pad(depMin)}`,
      arrivalTime: `${pad(arrHour)}:${pad(arrMin)}`,
      duration: `${durHours}h ${pad(durMin)}m`,
      durationMinutes: durHours * 60 + durMin,
      departureMinutes: depMinutes,
      availableSeats,
      fare,
      rating: (4.0 + Math.random() * 1).toFixed(1),
      boardingPoint: `${sourceName} ISBT`,
      droppingPoint: `${destName} Bus Stand`,
    });
  }
  return trips;
};

export const generateSeats = (tripId, baseFare) => {
  const booked = new Set(["1A", "2B", "3C", "4D", "5A", "7B", "8C", "10D"]);
  const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const cols = ["A", "B", "C", "D"];
  return rows.flatMap((row) =>
    cols.map((col) => {
      const name = `${row}${col}`;
      const windowSeat = col === "A" || col === "D";
      return {
        name,
        available: !booked.has(name),
        fare: Number(baseFare || 0) + (windowSeat ? 50 : 0),
        type: windowSeat ? "Window" : "Aisle",
      };
    })
  );
};
