// Vercel Serverless Function for Full Site CMS Endpoint
import fs from 'fs';
import path from 'path';

let inMemoryState = null;

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const dataFilePath = path.join('/tmp', 'cms_db.json');

  if (req.method === 'GET') {
    try {
      if (fs.existsSync(dataFilePath)) {
        const content = fs.readFileSync(dataFilePath, 'utf-8');
        return res.status(200).json(JSON.parse(content));
      }
    } catch {}

    if (inMemoryState) {
      return res.status(200).json(inMemoryState);
    }

    return res.status(200).json({});
  }

  if (req.method === 'POST') {
    const data = req.body || {};
    inMemoryState = data;

    try {
      fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf-8');
    } catch {}

    return res.status(200).json({ success: true, data });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
