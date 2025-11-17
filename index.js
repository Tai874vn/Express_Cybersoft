import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import likeRoutes from "./src/routes/likeRoutes.js";
import rateRoutes from "./src/routes/rateRoutes.js";
import orderRoutes from "./src/routes/orderRoutes.js";
import restaurantRoutes from "./src/routes/restaurantRoutes.js";

const app = express();
const PORT = 3000;

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Set up EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// View Routes
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/api-docs", (req, res) => {
  res.render("api-docs");
});

app.get("/restaurants", (req, res) => {
  res.render("restaurants");
});

// API Routes
app.use("/api", likeRoutes);
app.use("/api", rateRoutes);
app.use("/api", orderRoutes);
app.use("/api", restaurantRoutes);

// JSON endpoint for API info
app.get("/api", (req, res) => {
  res.json({
    message: "Food Restaurant API Server",
    endpoints: {
      likes: {
        "POST /api/like-restaurant": "Like a restaurant",
        "POST /api/unlike-restaurant": "Unlike a restaurant",
        "GET /api/get-likes-by-restaurant/:res_id":
          "Get all likes for a restaurant",
        "GET /api/get-likes-by-user/:user_id": "Get all likes by a user",
      },
      ratings: {
        "POST /api/rate-restaurant": "Add/Update restaurant rating",
        "GET /api/get-ratings-by-restaurant/:res_id":
          "Get all ratings for a restaurant",
        "GET /api/get-ratings-by-user/:user_id": "Get all ratings by a user",
      },
      orders: {
        "POST /api/create-order": "Create a new order",
        "GET /api/get-orders-by-user/:user_id": "Get all orders by a user",
      },
      restaurants: {
        "GET /api/restaurants": "Get all restaurants with stats",
        "GET /api/restaurants/:res_id": "Get restaurant by ID",
      },
    },
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
