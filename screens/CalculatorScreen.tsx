import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageBackground,
  ScrollView,
} from 'react-native';

export default function CalculatorScreen({ route, navigation }) {
  const {
    sixMonthCourse,
    sixMonthPrice,
    sixWeekCourse,
    sixWeekPrice,
  } = route.params || {};

  const [total, setTotal] = useState(0);

  const handleCalculate = () => {
    setTotal((sixMonthPrice || 0) + (sixWeekPrice || 0));
  };

  return (
    <ImageBackground
      source={require('../assets/wp10601730.jpg')}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Image
            source={require('../assets/logo.jpg')}
            style={styles.logo}
          />

          <Text style={styles.title}>Course Calculator</Text>

          {(sixMonthCourse || sixWeekCourse) ? (
            <View style={styles.infoBox}>
              {sixMonthCourse && (
                <>
                  <Text style={styles.label}>6-Month Course:</Text>
                  <Text style={styles.value}>{sixMonthCourse} - R{sixMonthPrice}</Text>
                </>
              )}

              {sixWeekCourse && (
                <>
                  <Text style={styles.label}>6-Week Course:</Text>
                  <Text style={styles.value}>{sixWeekCourse} - R{sixWeekPrice}</Text>
                </>
              )}
            </View>
          ) : (
            <Text style={styles.label}>No courses selected.</Text>
          )}

          <TouchableOpacity style={styles.calculateButton} onPress={handleCalculate}>
            <Text style={styles.buttonText}>Calculate</Text>
          </TouchableOpacity>

          {total > 0 && (
            <Text style={styles.totalText}>Total: R{total}</Text>
          )}

          <TouchableOpacity
            style={styles.nextButton}
            onPress={() => navigation.navigate('Contact', { 
              sixMonthCourse,
              sixMonthPrice,
              sixWeekCourse,
              sixWeekPrice,
            })}
          >
            <Text style={styles.buttonText}>Go to Contact / Checkout</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2025 Solidarity (Pty) Ltd. All rights reserved.
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, resizeMode: 'cover' },
  overlay: { flex: 1, backgroundColor: 'rgba(0, 0, 64, 0.7)' },
  scrollContent: { alignItems: 'center', padding: 20, paddingBottom: 80 }, 
  logo: { width: 100, height: 100, marginBottom: 15, borderRadius: 50, backgroundColor: 'white' },
  title: { fontSize: 28, fontWeight: 'bold', color: 'white', marginBottom: 20 },
  infoBox: { backgroundColor: 'rgba(0,168,107,0.2)', padding: 15, borderRadius: 10, marginBottom: 20, width: '80%' },
  label: { color: 'white', fontSize: 18, fontWeight: '600', marginTop: 5 },
  value: { color: '#00FF88', fontSize: 20, fontWeight: 'bold', marginBottom: 5 },
  calculateButton: { backgroundColor: '#00A86B', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 25, marginBottom: 15 },
  nextButton: { backgroundColor: '#001F3F', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 25, marginTop: 10 },
  buttonText: { color: 'white', fontWeight: '700', fontSize: 16 },
  totalText: { color: '#00FF88', fontSize: 22, fontWeight: 'bold', marginTop: 15 },
  footer: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: '', paddingVertical: 15, alignItems: 'center' },
  footerText: { color: 'white', fontSize: 14 },
});
