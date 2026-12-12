require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/positionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;
const TOKEN_KEY = process.env.TOKEN_KEY || "change_this_secret_key_in_env";
const isProd = process.env.NODE_ENV === "production";

const app = express();

// Trust proxy zaroori hai jab backend Render / Railway / Nginx par HTTPS ke peeche chalta hai
if (isProd) {
  app.set("trust proxy", 1);
}

const normalizeOrigin = (url) => {
  if (!url || typeof url !== "string") return null;
  return url.trim().replace(/\/+$/, "");
};

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:5173",
  "https://tradenest-app.netlify.app",
  "https://tradenest-dashboard.netlify.app",
  process.env.FRONTEND_URL,
  process.env.DASHBOARD_URL,
]
  .map(normalizeOrigin)
  .filter(Boolean);

const corsOptions = {
  origin: function (origin, callback) {
    // Allow non-browser requests (Postman, curl, server-to-server) without Origin header
    if (!origin) {
      return callback(null, true);
    }

    const cleanedOrigin = normalizeOrigin(origin);
    if (allowedOrigins.includes(cleanedOrigin)) {
      return callback(null, true);
    }

    console.warn("Blocked by CORS:", origin);
    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(cookieParser());
app.use(bodyParser.json());
app.use(express.json());

const cookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? "none" : "lax",
  maxAge: 3 * 24 * 60 * 60 * 1000,
};

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "tradenest-api" });
});

// --- USER MODEL & AUTH HELPERS ---
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "Your email address is required"],
    unique: true,
    lowercase: true,
    trim: true,
  },
  username: {
    type: String,
    required: [true, "Your username is required"],
    trim: true,
  },
  password: {
    type: String,
    required: [true, "Your password is required"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

const UserModel = mongoose.models.User || mongoose.model("User", userSchema);

const createSecretToken = (id) => {
  return jwt.sign({ id }, TOKEN_KEY, {
    expiresIn: 3 * 24 * 60 * 60,
  });
};

// Optional/strict auth helper: token ho to user attach karta hai
const getAuthenticatedUser = async (req) => {
  const token = req.cookies?.token;
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, TOKEN_KEY);
    if (!decoded?.id) return null;
    const user = await UserModel.findById(decoded.id).select("_id username email");
    return user || null;
  } catch {
    return null;
  }
};

// Purane legacy data (jisme userId set nahi hai) sirf Krishna ke account ke liye
const isLegacyOwner = (user) => {
  if (!user) return false;
  const uname = String(user.username || "").toLowerCase();
  const uemail = String(user.email || "").toLowerCase();
  return uname.includes("krishna") || uemail.includes("krishna");
};

const buildUserDataFilter = (user) => {
  if (!user?._id) {
    return { userId: { $exists: false } };
  }

  if (isLegacyOwner(user)) {
    return {
      $or: [
        { userId: user._id },
        { userId: String(user._id) },
        { userId: { $exists: false } },
        { userId: null },
      ],
    };
  }

  // Naye users ke liye strictly unhi ka userId
  return {
    $or: [{ userId: user._id }, { userId: String(user._id) }],
  };
};

const verifyAuthToken = async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      return res.json({ status: false, user: null });
    }

    return res.json({
      status: true,
      user: {
        _id: user._id,
        name: user.username,
        username: user.username,
        email: user.email,
      },
      email: user.email,
    });
  } catch (err) {
    console.error("Token verification error:", err);
    return res
      .status(500)
      .json({ status: false, message: "Verification failed" });
  }
};

// --- AUTH ROUTES ---
app.post("/signup", async (req, res) => {
  try {
    const { email, password, username } = req.body;
    if (!email || !password || !username) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const existingUser = await UserModel.findOne({
      email: email.toLowerCase().trim(),
    });
    if (existingUser) {
      return res
        .status(409)
        .json({ success: false, message: "User already exists" });
    }

    const user = await UserModel.create({
      email: email.toLowerCase().trim(),
      username: username.trim(),
      password,
    });

    const token = createSecretToken(user._id);
    res.cookie("token", token, cookieOptions);

    return res.status(201).json({
      success: true,
      message: "User signed up successfully",
      user: {
        _id: user._id,
        name: user.username,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ success: false, message: "Signup failed" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const user = await UserModel.findOne({
      email: email.toLowerCase().trim(),
    });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Incorrect password or email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Incorrect password or email" });
    }

    const token = createSecretToken(user._id);
    res.cookie("token", token, cookieOptions);

    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      user: {
        _id: user._id,
        name: user.username,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ success: false, message: "Login failed" });
  }
});

app.post("/verify-user", verifyAuthToken);
app.post("/", verifyAuthToken);

app.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
  });
  return res.status(200).json({ success: true, message: "Logged out" });
});

// --- TRADING ROUTES (PER-USER ISOLATED) ---
app.get("/allHoldings", async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    const filter = buildUserDataFilter(user);
    const holdings = await HoldingsModel.find(filter);
    res.json(holdings);
  } catch (err) {
    console.error("Error fetching holdings:", err);
    res.status(500).json({ error: "Failed to fetch holdings" });
  }
});

app.get("/allPositions", async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    const filter = buildUserDataFilter(user);
    const positions = await PositionsModel.find(filter);
    res.json(positions);
  } catch (err) {
    console.error("Error fetching positions:", err);
    res.status(500).json({ error: "Failed to fetch positions" });
  }
});

app.get("/allOrders", async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    const filter = buildUserDataFilter(user);
    const orders = await OrdersModel.find(filter).sort({ _id: -1 });
    res.json(orders);
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

// --- LIVE STOCK QUOTE ROUTE (NO DAILY LIMIT, US + INDIA) ---
const stockCache = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000;

const US_TICKERS = new Set([
  "NVDA",
  "GOOGL",
  "GOOG",
  "AAPL",
  "MSFT",
  "AMZN",
  "TSLA",
  "META",
  "NFLX",
  "AMD",
  "INTC",
]);

const fetchYahooQuote = async (symbol) => {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    symbol
  )}?interval=1d&range=1d`;

  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
  });

  if (!response.ok) return null;

  const json = await response.json();
  const meta = json?.chart?.result?.[0]?.meta;
  const parsedPrice = Number(meta?.regularMarketPrice);

  if (!meta || Number.isNaN(parsedPrice)) return null;

  const prevClose = Number(
    meta.chartPreviousClose || meta.previousClose || parsedPrice
  );
  const diff = parsedPrice - prevClose;
  const changePct = prevClose > 0 ? (diff / prevClose) * 100 : 0;

  return {
    symbol,
    price: Number(parsedPrice.toFixed(2)),
    day: Number.isNaN(changePct) ? "0.00%" : `${changePct.toFixed(2)}%`,
    isLoss: diff < 0,
  };
};

app.get("/stockQuote/:symbol", async (req, res) => {
  try {
    const rawName = String(req.params.symbol || "").toUpperCase().trim();
    if (!rawName) {
      return res.status(400).json({ error: "Stock symbol is required" });
    }

    const cached = stockCache.get(rawName);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return res.json(cached.data);
    }

    const baseTicker = rawName.replace(/\.(BSE|BO|NS)$/i, "");
    const candidates = rawName.includes(".")
      ? [rawName, `${baseTicker}.NS`, `${baseTicker}.BO`]
      : US_TICKERS.has(rawName)
      ? [rawName, `${rawName}.NS`, `${rawName}.BO`]
      : [`${rawName}.NS`, `${rawName}.BO`, rawName];

    for (const candidate of candidates) {
      const quote = await fetchYahooQuote(candidate);
      if (quote) {
        const formattedData = {
          name: rawName,
          ...quote,
        };
        stockCache.set(rawName, { data: formattedData, timestamp: Date.now() });
        return res.json(formattedData);
      }
    }

    return res
      .status(404)
      .json({ error: `No live data found for ${rawName}` });
  } catch (err) {
    console.error("Stock quote error:", err);
    res.status(500).json({ error: "Failed to fetch live stock price" });
  }
});

app.post("/newOrder", async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    const { name, qty, price, mode } = req.body;
    const orderQty = Number(qty);
    const orderPrice = Number(price);

    if (!name || !orderQty || orderQty <= 0 || !mode) {
      return res.status(400).send("Invalid order details");
    }

    const orderDoc = {
      name,
      qty: orderQty,
      price: orderPrice,
      mode,
    };
    if (user?._id) {
      orderDoc.userId = user._id;
    }

    const newOrder = new OrdersModel(orderDoc);
    await newOrder.save();

    const holdingFilter = {
      name,
      ...buildUserDataFilter(user),
    };

    if (mode === "BUY") {
      const existingHolding = await HoldingsModel.findOne(holdingFilter);

      if (existingHolding) {
        const oldQty = Number(existingHolding.qty) || 0;
        const oldAvg = Number(existingHolding.avg) || 0;
        const updatedQty = oldQty + orderQty;
        const updatedAvg =
          updatedQty > 0
            ? (oldQty * oldAvg + orderQty * orderPrice) / updatedQty
            : orderPrice;

        existingHolding.qty = updatedQty;
        existingHolding.avg = Number(updatedAvg.toFixed(2));
        if (orderPrice > 0) {
          existingHolding.price = orderPrice;
        }
        if (user?._id && !existingHolding.userId) {
          existingHolding.userId = user._id;
        }
        await existingHolding.save();
      } else {
        const holdingDoc = {
          name,
          qty: orderQty,
          avg: orderPrice,
          price: orderPrice,
          net: "+0.00%",
          day: "+0.00%",
          isLoss: false,
        };
        if (user?._id) {
          holdingDoc.userId = user._id;
        }
        const newHolding = new HoldingsModel(holdingDoc);
        await newHolding.save();
      }
    } else if (mode === "SELL") {
      const existingHolding = await HoldingsModel.findOne(holdingFilter);

      if (existingHolding) {
        const remainingQty = Number(existingHolding.qty) - orderQty;
        if (remainingQty > 0) {
          existingHolding.qty = remainingQty;
          await existingHolding.save();
        } else {
          await HoldingsModel.deleteOne({ _id: existingHolding._id });
        }
      }
    }

    res.status(201).send("Order saved!");
  } catch (err) {
    console.error("Error saving order:", err);
    res.status(500).send("Failed to save order");
  }
});

// --- FUNDS MODEL & ROUTES ---
const fundsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
  availableMargin: { type: Number, default: 0 },
  openingBalance: { type: Number, default: 0 },
  payin: { type: Number, default: 0 },
  usedMargin: { type: Number, default: 0 },
  previousBalance: { type: Number, default: 0 },
});

const FundsModel =
  mongoose.models.Fund || mongoose.model("Fund", fundsSchema);

app.get("/userFunds", async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user?._id) {
      return res.json({
        availableMargin: 0,
        openingBalance: 0,
        payin: 0,
        usedMargin: 0,
        previousBalance: 0,
      });
    }

    let funds = await FundsModel.findOne({ userId: user._id });

    // Agar pehli baar khul raha hai to Krishna ke legacy account ke liye 3740 (3.74k) initialize karein
    if (!funds) {
      const initialAmount = isLegacyOwner(user) ? 3740 : 0;
      funds = await FundsModel.create({
        userId: user._id,
        availableMargin: initialAmount,
        openingBalance: initialAmount,
        payin: 0,
        usedMargin: 0,
        previousBalance: initialAmount,
      });
    }

    return res.json(funds);
  } catch (err) {
    console.error("Error fetching userFunds:", err);
    return res.status(500).json({ error: "Failed to fetch funds" });
  }
});

app.post("/updateFunds", async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user?._id) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { availableMargin, openingBalance, payin, usedMargin, previousBalance } =
      req.body;

    const updated = await FundsModel.findOneAndUpdate(
      { userId: user._id },
      {
        $set: {
          availableMargin: Number(availableMargin) || 0,
          openingBalance: Number(openingBalance) || 0,
          payin: Number(payin) || 0,
          usedMargin: Number(usedMargin) || 0,
          previousBalance: Number(previousBalance) || 0,
        },
      },
      { new: true, upsert: true }
    );

    return res.json(updated);
  } catch (err) {
    console.error("Error updating funds:", err);
    return res.status(500).json({ error: "Failed to update funds" });
  }
});

async function startServer() {
  try {
    if (!uri) {
      throw new Error("MONGO_URL is missing in .env");
    }
    await mongoose.connect(uri);
    console.log("DB connected!");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("DB connection error:", err);
    process.exit(1);
  }
}

startServer();