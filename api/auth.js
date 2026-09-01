// Vercel Serverless Function for Admin Password Authentication
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(45).json({ error: 'Method not allowed' });
  }

  const { password } = req.body || {};
  const adminPassword = process.env.ADMIN_PASSWORD || process.env.VITE_ADMIN_PASSWORD || 'aesthera2026';

  if (password === adminPassword) {
    return res.status(200).json({
      success: true,
      token: `aesthera-admin-${Date.now()}`
    });
  }

  return res.status(401).json({
    success: false,
    error: 'Invalid admin credentials'
  });
}
