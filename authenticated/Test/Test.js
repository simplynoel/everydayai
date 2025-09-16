import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, ScrollView } from 'react-native';
import * as Location from 'expo-location';

const WEATHER_API_BASE_URL = 'https://api.open-meteo.com/v1/forecast';

export default function Welp() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [locationName, setLocationName] = useState(null); // To display the city name

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);

      // 1. Get Location Permissions
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Permission to access location was denied. Cannot fetch weather.');
        setLoading(false);
        Alert.alert(
          'Location Permission Denied',
          'Please enable location access in your device settings to get local weather.'
        );
        return;
      }

      // 2. Get Current Position
      let currentLocation;
      try {
        currentLocation = await Location.getCurrentPositionAsync({});
      } catch (err) {
        setError('Could not get current location. Make sure GPS is enabled.');
        setLoading(false);
        console.error("Error getting current position:", err);
        return;
      }

      const { latitude, longitude } = currentLocation.coords;

      // 3. Reverse Geocode to get City Name (Optional, but good for UX)
      try {
        let geocodedAddress = await Location.reverseGeocodeAsync({ latitude, longitude });
        if (geocodedAddress && geocodedAddress.length > 0) {
          setLocationName(geocodedAddress[0].city || geocodedAddress[0].subregion || 'Unknown City');
        }
      } catch (err) {
        console.warn('Could not reverse geocode location:', err);
        setLocationName('Unknown Location');
      }

      // 4. Fetch Weather Data from API
      try {
        const params = new URLSearchParams({
          latitude: latitude,
          longitude: longitude,
          current_weather: 'true',
          hourly: 'temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m',
          daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, // Use device's timezone
        });

        const response = await fetch(`${WEATHER_API_BASE_URL}?${params.toString()}`);
        const data = await response.json();

        if (response.ok) {
          setWeatherData(data);
        } else {
          setError(data.reason || 'Failed to fetch weather data.');
        }
      } catch (err) {
        setError('Error fetching weather data. Please check your network connection.');
        console.error("Error fetching weather data:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const getWeatherDescription = (weatherCode) => {
    // Open-Meteo uses WMO Weather interpretation codes (WWMO)
    // You'd map these to more readable descriptions and icons
    // For simplicity, here's a basic mapping
    if (weatherCode === 0) return 'Clear sky';
    if (weatherCode >= 1 && weatherCode <= 3) return 'Mainly clear, partly cloudy, and overcast';
    if (weatherCode >= 45 && weatherCode <= 48) return 'Fog and depositing rime fog';
    if (weatherCode >= 51 && weatherCode <= 55) return 'Drizzle';
    if (weatherCode >= 56 && weatherCode <= 57) return 'Freezing Drizzle';
    if (weatherCode >= 61 && weatherCode <= 65) return 'Rain';
    if (weatherCode >= 66 && weatherCode <= 67) return 'Freezing Rain';
    if (weatherCode >= 71 && weatherCode <= 75) return 'A bit of raain in';
    if (weatherCode >= 77) return 'Rain showers';
    if (weatherCode >= 80 && weatherCode <= 82) return 'Rain showers';
    if (weatherCode >= 85 && weatherCode <= 86) return 'Snow showers';
    if (weatherCode >= 95 && weatherCode <= 96) return 'Thunderstorm';
    if (weatherCode === 99) return 'Thunderstorm with heavy hail';
    return 'Unknown';
  };

  const formatTime = (isoString) => {
    return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Fetching weather data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.hintText}>Please check permissions and internet connection.</Text>
      </View>
    );
  }

  if (!weatherData) {
    return (
      <View style={styles.container}>
        <Text>No weather data available.</Text>
      </View>
    );
  }

  const currentWeather = weatherData.current_weather;
  const dailyForecast = weatherData.daily;
  const hourlyForecast = weatherData.hourly;

  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        <Text style={styles.locationHeader}>{locationName || 'Your Location'}</Text>

        {currentWeather && (
          <View style={styles.currentWeatherCard}>
            <Text style={styles.currentTemp}>
              {Math.round(currentWeather.temperature)}°C
            </Text>
            <Text style={styles.currentDescription}>
              {getWeatherDescription(currentWeather.weathercode)}
            </Text>
            <Text style={styles.currentDetails}>
              Wind: {currentWeather.windspeed} km/h | Humidity: {hourlyForecast?.relative_humidity_2m?.[0]}%
            </Text>
          </View>
        )}

        {dailyForecast && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Daily Forecast</Text>
            {dailyForecast.time.map((time, index) => (
              <View key={time} style={styles.dailyItem}>
                <Text style={styles.dailyDate}>
                  {new Date(time).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </Text>
                <Text style={styles.dailyTemp}>
                  Min: {Math.round(dailyForecast.temperature_2m_min[index])}°C / Max: {Math.round(dailyForecast.temperature_2m_max[index])}°C
                </Text>
                <Text style={styles.dailyDescription}>
                  {getWeatherDescription(dailyForecast.weather_code[index])}
                </Text>
              </View>
            ))}
          </View>
        )}

        {hourlyForecast && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Hourly Forecast</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {hourlyForecast.time.slice(0, 24).map((time, index) => ( // Show next 24 hours
                <View key={time} style={styles.hourlyItem}>
                  <Text style={styles.hourlyTime}>{formatTime(time)}</Text>
                  <Text style={styles.hourlyTemp}>{Math.round(hourlyForecast.temperature_2m[index])}°C</Text>
                  <Text style={styles.hourlyDescription}>
                    {getWeatherDescription(hourlyForecast.weather_code[index])}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60, // Adjust for status bar
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
  errorText: {
    color: 'red',
    fontSize: 18,
    textAlign: 'center',
  },
  hintText: {
    color: '#888',
    fontSize: 14,
    marginTop: 5,
    textAlign: 'center',
  },
  locationHeader: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  currentWeatherCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    marginBottom: 30,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  currentTemp: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#3498db',
  },
  currentDescription: {
    fontSize: 22,
    marginTop: 5,
    color: '#555',
  },
  currentDetails: {
    fontSize: 16,
    marginTop: 10,
    color: '#777',
  },
  section: {
    width: '100%',
    marginTop: 20,
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  dailyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dailyDate: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    color: '#555',
  },
  dailyTemp: {
    fontSize: 16,
    flex: 1.2,
    textAlign: 'right',
    color: '#666',
  },
  dailyDescription: {
    fontSize: 16,
    flex: 1.5,
    textAlign: 'right',
    color: '#666',
  },
  hourlyItem: {
    alignItems: 'center',
    marginRight: 15,
    paddingVertical: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    paddingHorizontal: 15,
    minWidth: 90,
  },
  hourlyTime: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#555',
  },
  hourlyTemp: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
    color: '#3498db',
  },
  hourlyDescription: {
    fontSize: 12,
    marginTop: 3,
    textAlign: 'center',
    color: '#777',
  },
});