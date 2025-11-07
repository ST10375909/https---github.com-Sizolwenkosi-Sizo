import React from 'react'; 
import { View, Text, StyleSheet, Image, ImageBackground, ScrollView, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={require('../assets/wp10601730.jpg')} 
      style={styles.background}
    >
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.scrollContent}>

          {/* Hero Section */}
          <Image
            source={require('../assets/logo.jpg')}
            style={styles.logo}
          />
          <Text style={styles.welcomeText}>Welcome To</Text>
          <Text style={styles.title}>Empowering The Nation</Text>
          <Text style={styles.subtitle}>
            Building a brighter future through skills, knowledge, and innovation.
          </Text>

          {/* Features Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Why Choose Us?</Text>
            <View style={styles.featureItem}>
              <Text style={styles.featureBullet}>•</Text>
              <Text style={styles.featureText}>Professional & Experienced Trainers</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureBullet}>•</Text>
              <Text style={styles.featureText}>Flexible 6-Month and 6-Week Courses</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureBullet}>•</Text>
              <Text style={styles.featureText}>Affordable Prices & Quality Learning</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureBullet}>•</Text>
              <Text style={styles.featureText}>Career Guidance & Support</Text>
            </View>
          </View>

          {/* Testimonials Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Our Students Say</Text>
            <Text style={styles.testimonial}>
              "Empowering The Nation helped me gain new skills and confidence to start my own business!" – Thabo M.
            </Text>
            <Text style={styles.testimonial}>
              "Flexible courses and excellent trainers. Highly recommend!" – Nomsa P.
            </Text>
          </View>

          {/* Call-to-Action Button */}
          <TouchableOpacity
            style={[styles.button, { marginBottom: 30 }]}
            onPress={() => navigation.navigate('Courses')}
          >
            <Text style={styles.buttonText}>Get Started Today</Text>
          </TouchableOpacity>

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
  overlay: { flex: 1, backgroundColor: 'rgba(0, 0, 64, 0.7)' }, 
  scrollContent: { alignItems: 'center', padding: 20, paddingBottom: 80 },
  logo: { width: 120, height: 120, marginBottom: 20, borderRadius: 60, backgroundColor: 'white' },
  welcomeText: { fontSize: 22, color: '#00FF88', fontWeight: '600', marginBottom: 5 },
  title: { fontSize: 28, color: 'white', fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  subtitle: { fontSize: 16, color: 'white', textAlign: 'center', marginBottom: 30, paddingHorizontal: 20 },
  button: { backgroundColor: '#00A86B', paddingVertical: 12, paddingHorizontal: 30, borderRadius: 25, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 4, elevation: 5 },
  buttonText: { color: 'white', fontWeight: '700', fontSize: 16 },
  section: { backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 10, padding: 20, marginVertical: 15, width: '100%' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#001F3F', marginBottom: 15, textAlign: 'center' },
  featureItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  featureBullet: { color: '#00A86B', fontSize: 18, marginRight: 8 },
  featureText: { fontSize: 16, color: '#001F3F' },
  testimonial: { fontStyle: 'italic', fontSize: 16, color: '#001F3F', marginBottom: 10, textAlign: 'center' },
  footer: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: '', paddingVertical: 15, alignItems: 'center' },
  footerText: { color: 'white', fontSize: 14 },
});
