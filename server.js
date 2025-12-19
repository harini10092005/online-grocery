const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
connectDB();

// After DB connection, seed data if categories collection is empty
const Category = require("./models/Category");
const maybeSeed = async () => {
  try {
    const count = await Category.countDocuments();
    if (count === 0) {
      console.log("No categories found — running seeder...");
      const { seed } = require("./seed");
      await seed();
      console.log("Seeding finished.");
    }
  } catch (err) {
    console.error("Seeding check failed:", err.message || err);
  }
};

// run seeding check after slight delay to ensure DB connection established
setTimeout(maybeSeed, 1000);

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/categories", require("./routes/categories"));
app.use("/api/users", require("./routes/users"));

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
