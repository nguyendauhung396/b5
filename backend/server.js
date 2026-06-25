// =========================
// IMPORT
// =========================
const express = require("express");
const cors = require("cors");
require("dotenv").config(); // <-- CHÌA KHÓA: Thêm dòng này ở đầu để nạp biến từ file .env

const doctorRoutes = require("./routers/doctorRoutes");
const patientRoutes = require("./routers/patientRoutes");

// =========================
// CREATE APP
// =========================
const app = express();

// =========================
// MIDDLEWARE
// =========================
app.use(cors());
app.use(express.json());

// =========================
// HEALTH CHECK
// =========================
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend running OK",
    data: null,
  });
});

// =========================
// ROUTES
// =========================
app.use("/doctors", doctorRoutes);
app.use("/patients", patientRoutes);

// =========================
// START SERVER
// =========================
// SỬA ĐOẠN NÀY: Lấy cổng PORT từ file .env, nếu không có thì mặc định chạy 3000
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});