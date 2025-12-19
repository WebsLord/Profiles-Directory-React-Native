// screens/ProfilesListScreen.js

import { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { api } from '../api/client';

export default function ProfilesListScreen({ navigation }) {
  // State management for profiles, pagination, and loading status.
  // Profiller, sayfalama ve yükleme durumu için durum yönetimi.
  const [profiles, setProfiles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true); // Is there more data? -> Daha fazla veri var mı?
  const [refreshing, setRefreshing] = useState(false); // For pull-to-refresh -> Aşağı çekip yenileme için.

  // Function to fetch profiles from the API.
  // API'den profilleri çeken fonksiyon.
  const fetchProfiles = async (pageNumber = 1, shouldRefresh = false) => {
    if (loading) return; // Prevent multiple requests. -> Çoklu isteği önle.

    setLoading(true);
    try {
      // Request data with pagination limits.
      // Sayfalama limitleri ile veri iste.
      const response = await api.get(`/profiles?page=${pageNumber}&limit=10`);
      
      if (response.data.length === 0) {
        setHasMore(false); // Stop fetching if no data left. -> Veri kalmadıysa çekmeyi durdur.
      } else {
        // If refreshing, replace data; otherwise append new data.
        // Yenileniyorsa veriyi değiştir, yoksa yeni veriyi ekle.
        setProfiles(prev => shouldRefresh ? response.data : [...prev, ...response.data]);
        setPage(prev => pageNumber + 1);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Failed to load profiles. Check connection."); 
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Initial load on component mount.
  // Bileşen yüklendiğinde ilk yükleme.
  useEffect(() => {
    fetchProfiles(1, true);
  }, []);

  // Handle pull-to-refresh action.
  // Aşağı çekip yenileme işlemini yönet.
  const onRefresh = () => {
    setRefreshing(true);
    setHasMore(true);
    fetchProfiles(1, true); // Reset to page 1. -> 1. sayfaya sıfırla.
  };

  // Render individual profile card.
  // Bireysel profil kartını çiz.
  const renderItem = ({ item }) => (
    <Pressable 
      style={styles.card}
      onPress={() => navigation.navigate('ProfileDetail', { id: item.id })}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.email}>{item.email}</Text>
    </Pressable>
  );

  // Loading spinner at the bottom while scrolling.
  // Kaydırma sırasında alttaki yükleme animasyonu.
  const renderFooter = () => {
    if (!loading || refreshing) return null;
    return <ActivityIndicator size="large" color="#007AFF" style={{ margin: 20 }} />;
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={profiles}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        onEndReached={() => {
          if (hasMore) fetchProfiles(page);
        }}
        onEndReachedThreshold={0.5} // Trigger when half screen away from bottom. -> Alttan yarım ekran kalınca tetikle.
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 10,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2, // Shadow for Android. -> Android için gölge.
    shadowColor: '#000', // Shadow for iOS. -> iOS için gölge.
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  email: {
    fontSize: 14,
    color: 'gray',
  },
});