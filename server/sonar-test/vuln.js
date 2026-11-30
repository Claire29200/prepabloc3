// FICHIER DE TEST SONARQUBE - VOLONTAIREMENT VULNÉRABLE - NE JAMAIS BRANCHER
const express = require("express");
const { pool } = require("../config/db");
const router = express.Router();

// Injection SQL : la valeur de l'URL est concaténée dans la requête
router.get("/sonar-test/sql", async (req, res) => {
  const [rows] = await pool.query(
    `SELECT * FROM users WHERE email = '${req.query.email}'`,
  );
  res.json(rows);
});

// XSS réfléchi : la valeur de l'URL est renvoyée dans du HTML sans échappement
router.get("/sonar-test/xss", (req, res) => {
  res.send(`<p>Bonjour ${req.query.name}</p>`);
});

module.exports = router;
