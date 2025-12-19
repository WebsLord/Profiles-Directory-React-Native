// screens/ProfileDetailScreen.js

import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { api } from '../api/client';

export default function ProfileDetailScreen({ route }) {
  // Get the ID passed from the previous screen.
  // Önceki ekrandan gönderilen ID'yi al.
  const { id } = route.params;

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch specific profile details by ID.
    // ID'ye göre belirli profil detaylarını çek.
    const fetchProfileDetails = async () => {
      try {
        const response = await api.get(`/profiles/${id}`);
        setProfile(response.data);
      } catch (error) {
        console.error("Detail fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileDetails();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.center}>
        <Text>Profile not found! / Profil bulunamadı!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.bio}>{profile.bio}</Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.label}>Email / E-posta:</Text>
        <Text style={styles.value}>{profile.email}</Text>

        <Text style={styles.label}>Phone / Telefon:</Text>
        <Text style={styles.value}>{profile.phone}</Text>

        <Text style={styles.label}>Age / Yaş:</Text>
        <Text style={styles.value}>{profile.age}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 30,
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  bio: {
    fontSize: 16,
    color: '#e0e0e0',
    marginTop: 10,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  infoSection: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    color: 'gray',
    marginTop: 15,
    fontWeight: '600',
  },
  value: {
    fontSize: 18,
    color: '#333',
    marginTop: 5,
  },
});