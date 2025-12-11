// controllers/passwordController.js
const DEFAULTS = {
  length: 12,
  numbers: true,
  symbols: false,
  uppercase: true,
  lowercase: true
};

function _parseBool(val, defaultVal) {
  if (val === undefined) return defaultVal;
  if (typeof val === 'boolean') return val;
  const s = String(val).toLowerCase();
  return s === 'true' || s === '1' || s === 'yes';
}

function _generatePassword(options = {}) {
  const opts = Object.assign({}, DEFAULTS, options);
  const length = Math.max(1, Math.min(128, Number(opts.length) || DEFAULTS.length));

  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()-_=+[]{};:,.<>/?';

  let chars = '';
  if (opts.lowercase) chars += lower;
  if (opts.uppercase) chars += upper;
  if (opts.numbers) chars += numbers;
  if (opts.symbols) chars += symbols;

  if (!chars.length) {
    // fallback: at least lowercase
    chars = lower;
  }

  let result = '';
  for (let i = 0; i < length; i++) {
    const idx = Math.floor(Math.random() * chars.length);
    result += chars[idx];
  }

  return result;
}

// Handler for GET
function generateGet(req, res) {
  try {
    const opts = {
      length: req.query.length || DEFAULTS.length,
      numbers: _parseBool(req.query.numbers, DEFAULTS.numbers),
      symbols: _parseBool(req.query.symbols, DEFAULTS.symbols),
      uppercase: _parseBool(req.query.uppercase, DEFAULTS.uppercase),
      lowercase: _parseBool(req.query.lowercase, DEFAULTS.lowercase)
    };
    const password = _generatePassword(opts);
    res.json({ success: true, options: opts, password });
  } catch (err) {
    res.status(500).json({ success: false, error: String(err) });
  }
}

// Handler for POST
function generatePost(req, res) {
  try {
    const body = req.body || {};
    const opts = {
      length: body.length || DEFAULTS.length,
      numbers: _parseBool(body.numbers, DEFAULTS.numbers),
      symbols: _parseBool(body.symbols, DEFAULTS.symbols),
      uppercase: _parseBool(body.uppercase, DEFAULTS.uppercase),
      lowercase: _parseBool(body.lowercase, DEFAULTS.lowercase)
    };
    const password = _generatePassword(opts);
    res.json({ success: true, options: opts, password });
  } catch (err) {
    res.status(500).json({ success: false, error: String(err) });
  }
}

module.exports = {
  generateGet,
  generatePost,
  _generatePassword
};
