const express = require('express');
const router = express.Router();
const controller = require('../controllers/passwordController');

// GET /api/password?length=12&numbers=true&symbols=true&uppercase=true
router.get('/', controller.generateGet);

// POST /api/password  with JSON body { "length":12, "numbers": true, ... }
router.post('/', controller.generatePost);

// Example route using req.params
router.get('/sample/:length', (req, res) => {
  const length = parseInt(req.params.length, 10) || 12;
  const pwd = controller._generatePassword({ length });
  res.json({ length, password: pwd });
});

module.exports = router;
