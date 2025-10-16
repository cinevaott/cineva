import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

export default function UserLocation() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [loading, setLoading] = useState(true);

  const getLocation = async () => {
    setLoading(true);
    try {
      // Ask for permission
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Denied',
          'Please enable location access in your settings.'
        );
        setLoading(false);
        return;
      }

      // Get current position
      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setLocation(loc);

      //alert("latitude: " + loc.coords.latitude);  
    } catch (error) {
      //console.error('Location Error:', error);
      Alert.alert('Error', 'Unable to fetch location.');  
    } finally {
      setLoading(false); 
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  return (
    <>

    {/* <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : location ? (
        <>
          <Text>📍 Latitude: {location.coords.latitude}</Text>
          <Text>📍 Longitude: {location.coords.longitude}</Text>
        </>
      ) : (
        <Text>Could not fetch location</Text>
      )}
      <Button title="Get Location Again" onPress={getLocation} />
    </View> */}
    </>
  );
}
