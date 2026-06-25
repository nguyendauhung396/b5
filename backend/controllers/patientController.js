const db = require("../db");

// ===========================
// GET ALL PATIENTS
// ===========================
exports.getPatients = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        p.PatientID,
        p.UserID,
        u.FullName,
        u.Email,
        u.PhoneNumber
      FROM patients p
      JOIN users u ON p.UserID = u.UserID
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
// ===========================
// ADD PATIENT
// ===========================
exports.addPatient = async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const { FullName, Email, PasswordHash, PhoneNumber } = req.body;

    const [user] = await connection.query(`
      INSERT INTO users (FullName, Email, PasswordHash, PhoneNumber, Role)
      VALUES (?, ?, ?, ?, 'Patient')
    `, [FullName, Email, PasswordHash, PhoneNumber]);

    const userId = user.insertId;

    await connection.query(`
      INSERT INTO patients (UserID)
      VALUES (?)
    `, [userId]);

    await connection.commit();

    res.json({ success: true });

  } catch (err) {
    await connection.rollback();
    res.status(500).json({ success: false, message: err.message });
  } finally {
    connection.release();
  }
};

// ===========================
// UPDATE PATIENT
// ===========================
exports.updatePatient = async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const patientId = req.params.id;
    const { FullName, Email, PhoneNumber } = req.body;

    const [[patient]] = await connection.query(`
      SELECT UserID FROM patients WHERE PatientID = ?
    `, [patientId]);

    if (!patient) {
      return res.status(404).json({ message: "Not found" });
    }

    await connection.query(`
      UPDATE users
      SET FullName=?, Email=?, PhoneNumber=?
      WHERE UserID=?
    `, [FullName, Email, PhoneNumber, patient.UserID]);

    await connection.commit();

    res.json({ success: true });

  } catch (err) {
    await connection.rollback();
    res.status(500).json({ message: err.message });
  } finally {
    connection.release();
  }
};

// ===========================
// DELETE PATIENT
// ===========================
exports.deletePatient = async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const patientId = req.params.id;

    const [[patient]] = await connection.query(`
      SELECT UserID FROM patients WHERE PatientID = ?
    `, [patientId]);

    if (!patient) {
      return res.status(404).json({ message: "Not found" });
    }

    await connection.query(`
      DELETE FROM patients WHERE PatientID = ?
    `, [patientId]);

    await connection.query(`
      DELETE FROM users WHERE UserID = ?
    `, [patient.UserID]);

    await connection.commit();

    res.json({ success: true });

  } catch (err) {
    await connection.rollback();
    res.status(500).json({ message: err.message });
  } finally {
    connection.release();
  }
};