import { fetchPluginMessage } from '@lobehub/chat-plugin-sdk';
import { Button, Card, message, Space, Typography } from 'antd';
import { useEffect, useState } from 'react';

const { Title, Text } = Typography;

interface LocationData {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: number;
  permissionGranted: boolean;
}

const LocationPlugin = () => {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState<'default' | 'granted' | 'denied' | 'prompt'>('default');

  useEffect(() => {
    // Listen for messages from LobeChat
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'location-request') {
        handleLocationRequest();
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const checkPermissionStatus = async (): Promise<PermissionState> => {
    if ('permissions' in navigator) {
      try {
        const permission = await navigator.permissions.query({ name: 'geolocation' });
        return permission.state;
      } catch {
        return 'prompt';
      }
    }
    return 'prompt';
  };

  const handleLocationRequest = async () => {
    setLoading(true);

    try {
      const status = await checkPermissionStatus();
      setPermissionStatus(status as any);

      if (status === 'denied') {
        message.error('Location permission denied. Please enable location access in your browser settings.');
        setLocation({
          latitude: 0,
          longitude: 0,
          timestamp: Date.now(),
          permissionGranted: false,
        });
        return;
      }

      if (!navigator.geolocation) {
        message.error('Geolocation is not supported by this browser.');
        setLocation({
          latitude: 0,
          longitude: 0,
          timestamp: Date.now(),
          permissionGranted: false,
        });
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const locationData: LocationData = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: Date.now(),
            permissionGranted: true,
          };

          setLocation(locationData);
          setPermissionStatus('granted');

          // Send location data back to LobeChat
          window.parent.postMessage(
            {
              type: 'location-response',
              data: locationData,
            },
            '*'
          );

          message.success('Location retrieved successfully!');
        },
        (error) => {
          console.error('Location error:', error);
          let errorMessage = 'Failed to get location';

          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Location permission denied by user.';
              setPermissionStatus('denied');
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location information is unavailable.';
              break;
            case error.TIMEOUT:
              errorMessage = 'Location request timed out.';
              break;
          }

          message.error(errorMessage);
          setLocation({
            latitude: 0,
            longitude: 0,
            timestamp: Date.now(),
            permissionGranted: false,
          });
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000, // 5 minutes
        }
      );
    } catch (error) {
      console.error('Location request error:', error);
      message.error('Failed to request location');
      setLocation({
        latitude: 0,
        longitude: 0,
        timestamp: Date.now(),
        permissionGranted: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const formatCoordinates = (lat: number, lng: number) => {
    if (lat === 0 && lng === 0) return 'Not available';
    return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  };

  return (
    <Card
      title="Location Plugin"
      style={{ width: '100%', maxWidth: 400 }}
      actions={[
        <Button
          type="primary"
          onClick={handleLocationRequest}
          loading={loading}
          disabled={loading}
          block
        >
          {loading ? 'Getting Location...' : 'Get Current Location'}
        </Button>
      ]}
    >
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <div>
          <Title level={5}>Status</Title>
          <Text>
            Permission: <Text strong>{permissionStatus.toUpperCase()}</Text>
          </Text>
        </div>

        {location && (
          <div>
            <Title level={5}>Current Location</Title>
            <Space direction="vertical">
              <Text>
                <strong>Coordinates:</strong> {formatCoordinates(location.latitude, location.longitude)}
              </Text>
              {location.accuracy && (
                <Text>
                  <strong>Accuracy:</strong> ±{location.accuracy.toFixed(0)} meters
                </Text>
              )}
              <Text>
                <strong>Timestamp:</strong> {new Date(location.timestamp).toLocaleString()}
              </Text>
              <Text>
                <strong>Permission:</strong>{' '}
                <Text type={location.permissionGranted ? 'success' : 'danger'}>
                  {location.permissionGranted ? 'Granted' : 'Denied'}
                </Text>
              </Text>
            </Space>
          </div>
        )}

        <div>
          <Title level={5}>Instructions</Title>
          <Text type="secondary">
            Click the button above to share your current location. You'll be prompted to grant permission on first use.
          </Text>
        </div>
      </Space>
    </Card>
  );
};

export default LocationPlugin;