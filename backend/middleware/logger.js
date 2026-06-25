// =========================
// MIDDLEWARE LOGGER
// =========================
// Chạy trước khi vào controller
// Mục đích: log request để debug

const logger = (req, res, next) => {

    // req.method = GET/POST/PUT/DELETE
    // req.url = đường dẫn API
    console.log(`[LOGGER] ${req.method} ${req.url}`);

    // next() = cho request đi tiếp
    next();
};

module.exports = logger;
