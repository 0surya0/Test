const express = require("express");
const cors = require("cors");
const compression = require("compression");
const helmet = require("helmet");
const fs = require("fs");
const path = require("path");
const rateLimit = require("express-rate-limit");
const app = express();
const PORT = 3000;

app.use(helmet());
app.use(cors());
app.use(compression());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Body parser
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(express.static(__dirname + "/public"));
// Routes

app.get("/", (req, res) => {
  res.status(200).json({ status: "UP", timestamp: new Date().toISOString() });
});

// Sample list of names
const names = [
  "Emma",
  "Olivia",
  "Ava",
  "Isabella",
  "Sophia",
  "Mia",
  "Charlotte",
  "Amelia",
  "Harper",
  "Evelyn",
  "Abigail",
  "Emily",
  "Elizabeth",
  "Sofia",
  "Avery",
  "Ella",
  "Scarlett",
  "Grace",
  "Chloe",
  "Victoria",
  "Riley",
  "Aria",
  "Lily",
  "Aubrey",
  "Zoey",
  "Penelope",
  "Lillian",
  "Addison",
  "Layla",
  "Natalie",
  "Camila",
  "Hannah",
  "Brooklyn",
  "Zoe",
  "Nora",
  "Leah",
  "Savannah",
  "Audrey",
  "Claire",
  "Eleanor",
  "Skylar",
  "Ellie",
  "Samantha",
  "Stella",
  "Paisley",
  "Violet",
  "Mila",
  "Allison",
  "Alexa",
  "Anna",
  "Hazel",
  "Aaliyah",
  "Ariana",
  "Lucy",
  "Caroline",
  "Sarah",
  "Genesis",
  "Kennedy",
  "Sadie",
  "Gabriella",
  "Madelyn",
  "Adeline",
  "Maya",
  "Autumn",
  "Aurora",
  "Piper",
  "Hailey",
  "Arianna",
  "Kaylee",
  "Ruby",
  "Serenity",
  "Eva",
  "Naomi",
  "Nevaeh",
  "Alice",
  "Luna",
  "Bella",
  "Quinn",
  "Madeline",
  "Lydia",
  "Peyton",
  "Melanie",
  "Kylie",
  "Aubree",
  "Mackenzie",
  "Kinsley",
  "Cora",
  "Julia",
  "Taylor",
  "Katherine",
  "Callie",
  "Vivian",
  "Gianna",
  "Reagan",
  "Eliana",
  "Brielle",
  "Jennifer",
  "Jessica",
  "Michelle",
  "Ashley",
  "Amanda",
  "Stephanie",
  "Nicole",
  "Rachel",
  "Melissa",
  "Rebecca",
  "Laura",
  "Amy",
  "Kimberly",
  "Angela",
  "Lisa",
  "Mary",
  "Margaret",
  "Nancy",
  "Karen",
  "Betty",
  "Helen",
  "Sandra",
  "Donna",
  "Carol",
  "Ruth",
  "Sharon",
  "Dorothy",
  "Patricia",
  "Linda",
  "Barbara",
  "Susan",
  "Deborah",
  "Catherine",
  "Christine",
  "Samantha",
  "Diana",
  "Janet",
  "Carolyn",
  "Marie",
  "Heather",
];

// API endpoint: GET /random-name
app.get("/random-name", (req, res) => {
  const randomIndex = Math.floor(Math.random() * names.length);
  const randomName = names[randomIndex];

  res.json({
    success: true,
    name: randomName,
  });
});

app.get("/rest/FlightCrew/Trips/Extended", (req, res) => {
  const { Email, Password, Lat = 0, Lng = 0, Flight } = req.query;

  // Validate required fields
  if (!Email || !Password) {
    return res.status(400).json({
      Status: "ERROR",
      Message: "Email and Password are required",
    });
  }

  // Load JSON file
  const jsonPath = path.join(__dirname, "output.json");
  let data;

  try {
    const fileData = fs.readFileSync(jsonPath, "utf8");
    data = JSON.parse(fileData);
  } catch (err) {
    return res.status(500).json({
      Status: "ERROR",
      Message: "Unable to read output.json",
    });
  }

  // Filter by Flight if provided
  if (Flight) {
    const filteredTrips = (data.Trips || []).filter(
      (trip) => trip.Flight === Flight
    );

    return res.json({
      Trips: filteredTrips,
      Status: "SUCCESS",
    });
  }

  // Return full data if no filter
  return res.json(data);
});

app.use((req, res) => {
  res.status(404).json({
    code: 404,
    message: "Route not found",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
