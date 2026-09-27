import db from "../config/db.js";
import bcrypt from "bcrypt";
export const getSettings = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT
      id,
      name,
      email,
      role,
      phone,
      farm_name,
      location,
      farm_size,
      email_notifications,
      push_notifications,
      disease_alerts,
      weather_alerts,
      weekly_reports
    FROM users
    WHERE id = ?
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database error",
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(result[0]);
  });
};
// update setting
export const updateSettings = (req, res) => {
  const userId = req.user.id;

  const {
    name,
    phone,
    farm_name,
    location,
    farm_size,
    email_notifications,
    push_notifications,
    disease_alerts,
    weather_alerts,
    weekly_reports,
  } = req.body;

  const sql = `
    UPDATE users
    SET
      name=?,
      phone=?,
      farm_name=?,
      location=?,
      farm_size=?,
      email_notifications=?,
      push_notifications=?,
      disease_alerts=?,
      weather_alerts=?,
      weekly_reports=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      name,
      phone,
      farm_name,
      location,
      farm_size,
      email_notifications,
      push_notifications,
      disease_alerts,
      weather_alerts,
      weekly_reports,
      userId,
    ],
    (err) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to update settings",
        });
      }

      res.status(200).json({
        message: "Settings updated successfully",
      });
    }
  );
};
export const changePassword = async (req, res) => {
  const userId = req.user.id;

  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      message: "Current password and new password are required",
    });
  }

  const sql = "SELECT password FROM users WHERE id = ?";

  db.query(sql, [userId], async (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const user = result[0];

    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Current password is incorrect",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    db.query(
      "UPDATE users SET password=? WHERE id=?",
      [hashedPassword, userId],
      (err) => {
        if (err) {
          return res.status(500).json(err);
        }

        res.status(200).json({
          message: "Password changed successfully",
        });
      }
    );
  });
};