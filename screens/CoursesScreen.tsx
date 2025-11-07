import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageBackground,
  Modal,
  FlatList,
  ScrollView,
} from 'react-native';

export default function CoursesScreen({ navigation }) {
  const [selectedSixMonth, setSelectedSixMonth] = useState('');
  const [selectedSixMonthPrice, setSelectedSixMonthPrice] = useState(0);
  const [selectedSixWeek, setSelectedSixWeek] = useState('');
  const [selectedSixWeekPrice, setSelectedSixWeekPrice] = useState(0);
  const [openDropdown, setOpenDropdown] = useState(null); 

  const courses = [
    { name: 'First Aid', duration: '6-Month', price: 1500 },
    { name: 'Sewing', duration: '6-Month', price: 1500 },
    { name: 'Landscaping', duration: '6-Month', price: 1500 },
    { name: 'Life Skills', duration: '6-Week', price: 1500 },
    { name: 'Child Minding', duration: '6-Week', price: 750 },
    { name: 'Cooking', duration: '6-Week', price: 750 },
    { name: 'Gardening', duration: '6-Week', price: 750 },
  ];

  const sixMonthCourses = courses.filter(course => course.duration === '6-Month');
  const sixWeekCourses = courses.filter(course => course.duration === '6-Week');

  const renderDropdown = (data, type) => (
    <Modal transparent visible={openDropdown === type} animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.dropdownBox}>
          <FlatList
            data={data}
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  if (type === 'sixMonth') {
                    setSelectedSixMonth(item.name);
                    setSelectedSixMonthPrice(item.price);
                  } else {
                    setSelectedSixWeek(item.name);
                    setSelectedSixWeekPrice(item.price);
                  }
                  setOpenDropdown(null);
                }}
              >
                <Text style={styles.dropdownText}>
                  {item.name} ({item.duration}) - R{item.price}
                </Text>
              </TouchableOpacity>
            )}
          />
          <TouchableOpacity
            onPress={() => setOpenDropdown(null)}
            style={styles.closeButton}
          >
            <Text style={{ color: 'white', fontWeight: '600' }}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <ImageBackground
      source={require('../assets/wp10601730.jpg')}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Image source={require('../assets/logo.jpg')} style={styles.logo} />

          <Text style={styles.title}>Empowering The Nation</Text>
          <Text style={styles.subtitle}>Select Your Courses</Text>

          {/* 6-Month Courses Dropdown */}
          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={() => setOpenDropdown('sixMonth')}
          >
            <Text style={styles.dropdownButtonText}>
              {selectedSixMonth ? `${selectedSixMonth} - R${selectedSixMonthPrice}` : 'Select 6-Month Course'}
            </Text>
          </TouchableOpacity>
          {renderDropdown(sixMonthCourses, 'sixMonth')}

          {/* 6-Week Courses Dropdown */}
          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={() => setOpenDropdown('sixWeek')}
          >
            <Text style={styles.dropdownButtonText}>
              {selectedSixWeek ? `${selectedSixWeek} - R${selectedSixWeekPrice}` : 'Select 6-Week Course'}
            </Text>
          </TouchableOpacity>
          {renderDropdown(sixWeekCourses, 'sixWeek')}

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              navigation.navigate('Calculator', {
                sixMonthCourse: selectedSixMonth,
                sixMonthPrice: selectedSixMonthPrice,
                sixWeekCourse: selectedSixWeek,
                sixWeekPrice: selectedSixWeekPrice,
              })
            }
          >
            <Text style={styles.buttonText}>Go to Calculator</Text>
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
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,64,0.7)' },
  scrollContent: { alignItems: 'center', padding: 20, paddingBottom: 80 }, // padding for footer
  logo: { width: 100, height: 100, marginBottom: 15, borderRadius: 50, backgroundColor: 'white' },
  title: { fontSize: 26, fontWeight: 'bold', color: 'white', marginBottom: 5 },
  subtitle: { fontSize: 18, color: '#00FF88', marginBottom: 20 },
  dropdownButton: { width: '80%', backgroundColor: 'white', padding: 12, borderRadius: 8, marginVertical: 8 },
  dropdownButtonText: { color: '#001F3F', fontSize: 16 },
  button: { backgroundColor: '#00A86B', paddingVertical: 12, paddingHorizontal: 35, borderRadius: 25, marginTop: 25 },
  buttonText: { color: 'white', fontWeight: '700', fontSize: 16 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
  dropdownBox: { width: '80%', backgroundColor: 'white', borderRadius: 10, padding: 15 },
  dropdownItem: { paddingVertical: 10, borderBottomColor: '#ddd', borderBottomWidth: 1 },
  dropdownText: { color: '#001F3F', fontSize: 16 },
  closeButton: { backgroundColor: '#00A86B', alignItems: 'center', padding: 10, borderRadius: 6, marginTop: 10 },
  footer: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: '', paddingVertical: 15, alignItems: 'center' },
  footerText: { color: 'white', fontSize: 14 },
});
