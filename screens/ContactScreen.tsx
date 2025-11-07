import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ImageBackground } from 'react-native';

export default function ContactScreen({ route }) {
  const {
    sixMonthCourse,
    sixMonthPrice,
    sixWeekCourse,
    sixWeekPrice,
  } = route.params || {};

  const total = (sixMonthPrice || 0) + (sixWeekPrice || 0);

  const handleConfirmPurchase = () => {
    Alert.alert(
      'Purchase Confirmed',
      `Thank you for purchasing!\nTotal: R${total}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <ImageBackground
      source={require('../assets/wp10601730.jpg')} 
      style={styles.background}
    >
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.content}>
          {/* Checkout / Information Card */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Your Checkout</Text>

            {sixMonthCourse ? (
              <View style={styles.item}>
                <Text style={styles.itemText}>{sixMonthCourse}</Text>
                <Text style={styles.itemPrice}>R{sixMonthPrice}</Text>
              </View>
            ) : null}

            {sixWeekCourse ? (
              <View style={styles.item}>
                <Text style={styles.itemText}>{sixWeekCourse}</Text>
                <Text style={styles.itemPrice}>R{sixWeekPrice}</Text>
              </View>
            ) : null}

            <View style={styles.total}>
              <Text style={styles.totalText}>Total:</Text>
              <Text style={styles.totalPrice}>R{total}</Text>
            </View>

            {/* Confirm Purchase Button */}
            <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmPurchase}>
              <Text style={styles.confirmButtonText}>Confirm Purchase</Text>
            </TouchableOpacity>
          </View>

          {/* Contact Information Card */}
          <View style={styles.contactCard}>
            <Text style={styles.contactTitle}>Find Us</Text>
            <Text style={styles.contactText}>Email: sizolwenkosig@gmail.com</Text>
            <Text style={styles.contactText}>Cell: 0614820611</Text>
            <Text style={styles.contactText}>Website: www.example.com</Text>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 Solidarity (Pty) Ltd. All rights reserved.</Text>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, resizeMode: 'cover' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,64,0.7)' }, 
  content: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  infoCard: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 10,
    width: '100%',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  infoTitle: { fontSize: 22, fontWeight: 'bold', color: '#001F3F', marginBottom: 15, textAlign: 'center' },
  item: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  itemText: { fontSize: 16, color: '#001F3F' },
  itemPrice: { fontSize: 16, color: '#001F3F', fontWeight: '600' },
  total: { borderTopWidth: 1, borderTopColor: '#ddd', paddingTop: 10, marginTop: 10, flexDirection: 'row', justifyContent: 'space-between' },
  totalText: { fontSize: 18, fontWeight: 'bold', color: '#001F3F' },
  totalPrice: { fontSize: 18, fontWeight: 'bold', color: '#00A86B' },
  confirmButton: { marginTop: 20, backgroundColor: '#00A86B', paddingVertical: 12, borderRadius: 25, alignItems: 'center' },
  confirmButtonText: { color: 'white', fontSize: 16, fontWeight: '700' },
  contactCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  contactTitle: { fontSize: 20, fontWeight: 'bold', color: '#001F3F', marginBottom: 10, textAlign: 'center' },
  contactText: { fontSize: 16, color: '#001F3F', marginBottom: 5, textAlign: 'center' },
  footer: { backgroundColor: 'yh', paddingVertical: 15, alignItems: 'center' },
  footerText: { color: 'white', fontSize: 14 },
});
