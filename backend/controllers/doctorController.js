const db = require("../db");

// ===========================
// GET ALL DOCTORS
// ===========================
exports.getDoctors = async (req, res) => {
  try {

    const [rows] = await db.query(`
      SELECT
      d.DoctorID,
      d.UserID,

u.FullName,

u.Email,

u.PhoneNumber,

d.Specialty

FROM doctors d

JOIN users u

ON d.UserID=u.UserID
    `);

    res.json({
      success: true,
      data: rows
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message
    });

  }
};



exports.searchDoctor = async (req, res) => {
  try {

    const keyword = req.query.keyword || "";

    const [rows] = await db.query(
      `
      SELECT
        d.DoctorID,
        d.UserID,
        u.FullName,
        u.Email,
        u.PhoneNumber,
        d.Specialty
      FROM doctors d
      JOIN users u
      ON d.UserID = u.UserID
      WHERE
        u.FullName LIKE ?
        OR d.Specialty LIKE ?
      `,
      [
        `%${keyword}%`,
        `%${keyword}%`
      ]
    );

    res.json({
      success: true,
      data: rows
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message
    });

  }
};

// ===========================
// ADD DOCTOR
// ===========================
exports.addDoctor = async (req, res) => {

    const connection = await db.getConnection();

    try {

        await connection.beginTransaction();

        const {
            FullName,
            Email,
            PasswordHash,
            PhoneNumber,
            Specialty,
               // mặc định nếu không gửi
        } = req.body;

        // Thêm User
        const [userResult] = await connection.query(
            `
            INSERT INTO users
            (
                FullName,
                Email,
                PasswordHash,
                PhoneNumber,
                Role
            )
            VALUES (?, ?, ?, ?, ?)
            `,
            [
                FullName,
                Email,
                PasswordHash,
                PhoneNumber,
                "Doctor"
            ]
        );

        // Lấy UserID vừa tạo
        const userId = userResult.insertId;

        // Thêm Doctor
        await connection.query(
            `
            INSERT INTO doctors
            (
                UserID,
                Specialty
                
            )
            VALUES (?, ?)
            `,
            [
                userId,
                Specialty,
                
            ]
        );

        await connection.commit();

        res.json({
            success: true,
            message: "Thêm bác sĩ thành công"
        });

    } catch (err) {

        await connection.rollback();

        res.status(500).json({
            success: false,
            message: err.message
        });

    } finally {

        connection.release();

    }

};

// ===========================
// UPDATE DOCTOR
// ===========================
exports.updateDoctor = async (req, res) => {

    const connection = await db.getConnection();

    try {

        await connection.beginTransaction();

        const doctorId = req.params.id;

        const {
            FullName,
            Email,
            PhoneNumber,
            Specialty,
            
        } = req.body;

        // Tìm UserID từ DoctorID
        const [[doctor]] = await connection.query(
            `
            SELECT UserID
            FROM doctors
            WHERE DoctorID = ?
            `,
            [doctorId]
        );

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy bác sĩ"
            });
        }

        const userId = doctor.UserID;

        // Cập nhật bảng users
        await connection.query(
            `
            UPDATE users
            SET
                FullName = ?,
                Email = ?,
                PhoneNumber = ?
            WHERE UserID = ?
            `,
            [
                FullName,
                Email,
                PhoneNumber,
                userId
            ]
        );

        // Cập nhật bảng doctors
        await connection.query(
            `
            UPDATE doctors
            SET
              Specialty = ?
            WHERE DoctorID = ?
            `,
            [
                Specialty,
                doctorId
            ]
        );

        await connection.commit();

        res.json({
            success: true,
            message: "Cập nhật thành công"
        });

    } catch (err) {

        await connection.rollback();

        res.status(500).json({
            success: false,
            message: err.message
        });

    } finally {

        connection.release();

    }

};

// ===========================
// DELETE DOCTOR
// ===========================
exports.deleteDoctor = async (req, res) => {

    const connection = await db.getConnection();

    try {

        await connection.beginTransaction();

        const doctorId = req.params.id;

        // Lấy UserID từ DoctorID
        const [[doctor]] = await connection.query(
            `
            SELECT UserID
            FROM doctors
            WHERE DoctorID = ?
            `,
            [doctorId]
        );

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy bác sĩ"
            });
        }

        const userId = doctor.UserID;

        // Xóa bảng doctors trước
        await connection.query(
            `
            DELETE FROM doctors
            WHERE DoctorID = ?
            `,
            [doctorId]
        );

        // Xóa bảng users
        await connection.query(
            `
            DELETE FROM users
            WHERE UserID = ?
            `,
            [userId]
        );

        await connection.commit();

        res.json({
            success: true,
            message: "Xóa bác sĩ thành công"
        });

    } catch (err) {

        await connection.rollback();

        res.status(500).json({
            success: false,
            message: err.message
        });

    } finally {

        connection.release();

    }

};