require("dotenv").config();
const express = require("express");
const cors = require("cors");
const auth = require("./routes/auth");
const transactions = require("./routes/transactions");
const cookieParser = require("cookie-parser");
const connectDB = require("./db");
connectDB();
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.use("/auth", auth);
app.use("/transactions", transactions);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
