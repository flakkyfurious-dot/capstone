// Populates the database with the starter product catalog.
// Run with: npm run seed
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import mongoose from "mongoose";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const run = async () => {
  await connectDB();

  const seedPath = path.join(__dirname, "data", "products.json");
  const products = JSON.parse(fs.readFileSync(seedPath, "utf-8"));

  // Drop Mongo's auto id field from the seed file -- Mongo will assign its own _id.
  const docs = products.map(({ id, ...rest }) => rest);

  await Product.deleteMany({});
  await Product.insertMany(docs);

  console.log(`Seeded ${docs.length} products.`);
  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
