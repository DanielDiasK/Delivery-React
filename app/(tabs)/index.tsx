import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useCart } from '@/context/CartContext';
import { categories, promotions, restaurants } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { itemCount } = useCart();
  const colorScheme = useColorScheme();
  const [searchText, setSearchText] = useState('');
  const insets = useSafeAreaInsets();
  
  // Calcular altura da tab bar dinamicamente
  const tabBarHeight = 60 + Math.max(insets.bottom, 0);

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top + 16, 70) }]}>
        <View style={styles.locationContainer}>
          <Ionicons name="location" size={18} color="#EA1D2C" />
          <ThemedText style={styles.addressText}>R. Vergueiro, 3185</ThemedText>
        </View>
        <TouchableOpacity>
          <Ionicons name="person-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por pratos ou restaurantes"
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: tabBarHeight + 20 }]}
        showsVerticalScrollIndicator={false}>
        
        {/* Promotional Banners */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.promotionsScroll}
          contentContainerStyle={styles.promotionsContainer}>
          {promotions.map((promo) => (
            <View 
              key={promo.id} 
              style={[styles.promoCard, { backgroundColor: promo.backgroundColor }]}>
              <View style={styles.promoContent}>
                <ThemedText style={styles.promoTitle}>{promo.title}</ThemedText>
                <ThemedText style={styles.promoSubtitle}>{promo.subtitle}</ThemedText>
              </View>
              <View style={styles.promoImage}>
                <ThemedText style={styles.promoEmoji}>
                  {promo.id === '1' ? '🍕' : '🍔'}
                </ThemedText>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Categories */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Explore por Categorias</ThemedText>
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={styles.categoryCard}>
                <View style={styles.categoryIconContainer}>
                  <ThemedText style={styles.categoryIcon}>{category.icon}</ThemedText>
                </View>
                <ThemedText style={styles.categoryName}>{category.name}</ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Restaurants */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Famosos na sua região</ThemedText>
          
          {restaurants.map((restaurant) => (
            <TouchableOpacity key={restaurant.id} style={styles.restaurantCard}>
              {restaurant.hasPromotion && (
                <View style={styles.promotionBadge}>
                  <ThemedText style={styles.promotionBadgeText}>PROMOÇÃO</ThemedText>
                </View>
              )}
              <View style={styles.restaurantImage}>
                <ThemedText style={styles.restaurantImageEmoji}>
                  {restaurant.category === 'Pizza' ? '🍕' : restaurant.category === 'Lanches' ? '🍔' : '🍣'}
                </ThemedText>
              </View>
              <View style={styles.restaurantInfo}>
                <ThemedText style={styles.restaurantName}>{restaurant.name}</ThemedText>
                <View style={styles.restaurantDetails}>
                  <View style={styles.ratingContainer}>
                    <ThemedText style={styles.ratingStar}>⭐</ThemedText>
                    <ThemedText style={styles.rating}>{restaurant.rating}</ThemedText>
                  </View>
                  <ThemedText style={styles.cuisine}>{restaurant.cuisine}</ThemedText>
                  <ThemedText style={styles.distance}>{restaurant.distance}</ThemedText>
                  <ThemedText style={styles.deliveryTime}>{restaurant.deliveryTime}</ThemedText>
                  {restaurant.freeDelivery ? (
                    <ThemedText style={styles.freeDelivery}>Entrega Grátis</ThemedText>
                  ) : (
                    <ThemedText style={styles.deliveryFee}>R$ {restaurant.deliveryFee.toFixed(2)}</ThemedText>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingBottom: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  addressText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#000',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
    paddingTop: 8,
  },
  promotionsScroll: {
    paddingLeft: 20,
  },
  promotionsContainer: {
    paddingRight: 20,
    gap: 12,
    paddingBottom: 8,
  },
  promoCard: {
    width: width * 0.85,
    height: 140,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
  },
  promoContent: {
    flex: 1,
  },
  promoTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  promoSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  promoImage: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  promoEmoji: {
    fontSize: 80,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: (width - 52) / 2,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 12,
  },
  categoryIconContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryIcon: {
    fontSize: 24,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#000',
  },
  restaurantCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    position: 'relative',
  },
  promotionBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#EA1D2C',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    zIndex: 1,
  },
  promotionBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  restaurantImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  restaurantImageEmoji: {
    fontSize: 80,
  },
  restaurantInfo: {
    padding: 16,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
  },
  restaurantDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingStar: {
    fontSize: 14,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  cuisine: {
    fontSize: 13,
    color: '#666',
    marginLeft: 4,
  },
  distance: {
    fontSize: 13,
    color: '#666',
    marginLeft: 4,
  },
  deliveryTime: {
    fontSize: 13,
    color: '#666',
    marginLeft: 4,
  },
  freeDelivery: {
    fontSize: 13,
    color: '#4CAF50',
    fontWeight: '600',
    marginLeft: 4,
  },
  deliveryFee: {
    fontSize: 13,
    color: '#666',
    marginLeft: 4,
  },
});
