export interface LocationRequest {
  requestPermission?: boolean;
}

export interface LocationResponse {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: number;
  permissionGranted: boolean;
  error?: string;
}

export interface PluginMessage {
  type: string;
  data?: any;
}