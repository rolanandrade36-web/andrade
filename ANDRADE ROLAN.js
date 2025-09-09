index.js
const express = require("express");
const app = express();
app.use(express.json());

// Ships data
let ships = [
  { id: 401, name: "MSC Meraviglia", type: "Cruise Ship", gross_tonnage: "171598", year_built: "2017", operator: "MSC Cruises", home_port: "Valletta" },
  { id: 402, name: "Ever Given", type: "Container Ship", gross_tonnage: "220940", year_built: "2018", operator: "Evergreen Marine", home_port: "Panama City" },
  { id: 403, name: "Queen Mary 2", type: "Ocean Liner", gross_tonnage: "148528", year_built: "2003", operator: "Cunard Line", home_port: "Southampton" },
  { id: 404, name: "USS Gerald R. Ford", type: "Aircraft Carrier", gross_tonnage: "100000", year_built: "2017", operator: "United States Navy", home_port: "Norfolk" },
  { id: 405, name: "Harmony of the Seas", type: "Cruise Ship", gross_tonnage: "226963", year_built: "2016", operator: "Royal Caribbean International", home_port: "Nassau" },
  { id: 406, name: "Oasis of the Seas", type: "Cruise Ship", gross_tonnage: "226838", year_built: "2009", operator: "Royal Caribbean International", home_port: "Port Canaveral" },
  { id: 407, name: "HSC Benchijigua Express", type: "High-Speed Ferry", gross_tonnage: "15545", year_built: "2005", operator: "Fred. Olsen Express", home_port: "San Sebastián de La Gomera" },
  { id: 408, name: "TI Europe", type: "Oil Tanker", gross_tonnage: "234006", year_built: "2002", operator: "Euronav", home_port: "Antwerp" },
  { id: 409, name: "Symphony of the Seas", type: "Cruise Ship", gross_tonnage: "228081", year_built: "2018", operator: "Royal Caribbean International", home_port: "Miami" }
];

// GET – get the name of the API author
app.get("/api/developer", (req, res) => {
  res.json({ developer: "Your Full Name Here" }); // change to your name
});

// GET – get a list of all ships
app.get("/api/ships", (req, res) => {
  res.json(ships);
});

// GET – get the list of all ships with gross tonnage less than 150000
app.get("/api/ships/tonnage/bulk-carriers", (req, res) => {
  const result = ships.filter(s => parseInt(s.gross_tonnage) < 150000);
  res.json(result);
});

// GET – get a specific ship by ID
app.get("/api/ships/:id", (req, res) => {
  const ship = ships.find(s => s.id === parseInt(req.params.id));
  if (!ship) return res.status(404).json({ error: "Ship not found" });
  res.json(ship);
});

// POST – add a new ship
app.post("/api/ships/add", (req, res) => {
  const newShip = { id: Date.now(), ...req.body };
  ships.push(newShip);
  res.status(201).json(newShip);
});

// PUT – update a specific ship
app.put("/api/ships/:id", (req, res) => {
  const index = ships.findIndex(s => s.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Ship not found" });
  ships[index] = { ...ships[index], ...req.body };
  res.json(ships[index]);
});

// DELETE – delete a ship
app.delete("/api/ships/:id", (req, res) => {
  const index = ships.findIndex(s => s.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Ship not found" });
  const deletedShip = ships.splice(index, 1);
  res.json(deletedShip[0]);
});
