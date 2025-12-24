import { View, Text, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import * as Location from 'expo-location'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

export default function LocationScreen() {
  const [location, setLocation] = useState<any>(null)
  const [place, setPlace] = useState<any>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  useEffect(() => {
    let subscription: Location.LocationSubscription

    ;(async () => {
      const { status } = await Location.requestForegroundPermissionsAsync()
      if (status !== 'granted') {
        setErrorMsg('Permission denied')
        return
      }

      subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 2000,   // ⬅️ increase interval
          distanceInterval: 10 // ⬅️ avoid excessive reverse geocode
        },
        async (loc) => {
          const { latitude, longitude } = loc.coords
          setLocation(loc.coords)

          // 🔥 Convert lat/lng → place name
          const address = await Location.reverseGeocodeAsync({
            latitude,
            longitude,
          })

          if (address.length > 0) {
            setPlace(address[0])
          }
        }
      )
    })()

    return () => {
      subscription && subscription.remove()
    }
  }, [])

  return (
    <View style={styles.container}>
      {errorMsg ? (
        <Text style={styles.text}>{errorMsg}</Text>
      ) : location ? (
        <>
          <Text style={styles.text}>
            <FontAwesome5 name="location-arrow" size={20} color="#d661c0ff" /> {place?.city}, {place?.region}
          </Text>
          

          \\
        </>
      ) : (
        <Text style={styles.text}>Fetching location...</Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: '15%',
    marginLeft: 10,
  },
  text: {
    color: '#d661c8ff',
    fontSize: 15,
    fontFamily: 'sans-serif-medium',
    marginBottom: 6,
  },
})
