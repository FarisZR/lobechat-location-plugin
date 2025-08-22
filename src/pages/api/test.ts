import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  res.status(200).json({
    status: 'healthy',
    message: 'Location plugin is running!',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    endpoints: {
      location: '/api/location',
      gateway: '/api/gateway',
      manifest: '/manifest-dev.json',
      test: '/api/test'
    }
  });
}