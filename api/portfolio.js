// Vercel Serverless Function for Portfolio CMS Endpoint
import fs from 'fs';
import path from 'path';

let inMemoryPortfolio = null;

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  // We reuse the same tmp file to sync data or just another tmp file.
  const dataFilePath = path.join('/tmp', 'cms_portfolio.json');

  if (req.method === 'GET') {
    try {
      if (fs.existsSync(dataFilePath)) {
        const content = fs.readFileSync(dataFilePath, 'utf-8');
        return res.status(200).json(JSON.parse(content));
      }
    } catch {}

    if (inMemoryPortfolio) {
      return res.status(200).json(inMemoryPortfolio);
    }

    return res.status(200).json([]); // default empty, it falls back in frontend
  }

  if (req.method === 'POST') {
    if (req.url && req.url.includes('/reorder')) {
      const data = req.body || {};
      return res.status(200).json({ success: true, data });
    }
    const data = req.body || {};
    let list = [];
    try {
      if (fs.existsSync(dataFilePath)) {
        list = JSON.parse(fs.readFileSync(dataFilePath, 'utf-8'));
      }
    } catch {}
    
    list.push(data);
    inMemoryPortfolio = list;
    try {
      fs.writeFileSync(dataFilePath, JSON.stringify(list, null, 2), 'utf-8');
    } catch {}
    return res.status(200).json({ success: true, data });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
