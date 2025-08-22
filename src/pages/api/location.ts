import { createErrorResponse, PluginErrorType } from '@lobehub/chat-plugin-sdk';
import { NextApiRequest, NextApiResponse } from 'next';
import { LocationRequest, LocationResponse } from '@/types';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json(createErrorResponse(PluginErrorType.MethodNotAllowed));
  }

  try {
    const { requestPermission = true }: LocationRequest = req.body || {};

    // This API endpoint serves as the interface for the LLM to request location
    // In a real implementation, this would:
    // 1. Check if location data is available from a cache or previous request
    // 2. If not available, trigger the frontend UI to request location
    // 3. Wait for the frontend to provide the location data
    // 4. Return the location data to the LLM

    // For now, we'll return a response indicating that location needs to be requested
    // The frontend UI will handle the actual location retrieval
    const response: LocationResponse = {
      latitude: 0,
      longitude: 0,
      accuracy: 0,
      timestamp: Date.now(),
      permissionGranted: false,
      error: requestPermission
        ? 'Location permission required. Please use the plugin UI to grant access.'
        : 'Location data not available',
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Location API error:', error);
    res.status(500).json(createErrorResponse(PluginErrorType.InternalServerError));
  }
}