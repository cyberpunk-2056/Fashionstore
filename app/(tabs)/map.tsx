import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBrandStore } from '../../store/useBrandStore';
import { useMapStore } from '../../store/useMapStore';
import { BRANDS } from '../../constants/brands';
import { SearchBar } from '../../components/SearchBar';
import { StoreMarker } from '../../components/StoreMarker';
import { StoreBottomSheet } from '../../components/StoreBottomSheet';
import { BrandChip } from '../../components/BrandChip';
import {
  getCurrentLocation,
  requestLocationPermission,
} from '../../services/locationService';
import {
  searchStoresForAllBrands,
  searchByAddress,
} from '../../services/placesService';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../constants/theme';

// Dark map style (Google Maps custom style)
const DARK_MAP_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#0a0a14' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0a0a14' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#6b7280' }] },
  {
    featureType: 'administrative',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#1f2937' }],
  },
  {
    featureType: 'administrative.land_parcel',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#4b5563' }],
  },
  {
    featureType: 'poi',
    elementType: 'geometry',
    stylers: [{ color: '#0f172a' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#4b5563' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#0f1f0f' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#1f4e1f' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#1e293b' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#0f172a' }],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#6b7280' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry',
    stylers: [{ color: '#1e3a5f' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#0f172a' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#4b6380' }],
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#0f172a' }],
  },
  {
    featureType: 'transit.station',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#6b7280' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#060d1a' }],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#1e3a5f' }],
  },
];

export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const mapRef = useRef<MapView>(null);

  const { selectedBrandIds } = useBrandStore();
  const {
    mapRegion,
    setMapRegion,
    activeMarker,
    setActiveMarker,
    activeBrandFilters,
    toggleBrandFilter,
    clearBrandFilters,
    stores,
    setStores,
    isLoadingStores,
    setLoadingStores,
  } = useMapStore();

  const [searchText, setSearchText] = useState('');
  const [userLat, setUserLat] = useState<number | null>(null);
  const [userLng, setUserLng] = useState<number | null>(null);

  // Determine visible stores based on brand filters
  const visibleStores = activeBrandFilters.length > 0
    ? stores.filter((s) => activeBrandFilters.includes(s.brandId))
    : stores.filter((s) => selectedBrandIds.includes(s.brandId));

  // Load user location and stores on mount
  useEffect(() => {
    (async () => {
      const loc = await getCurrentLocation();
      if (loc) {
        setUserLat(loc.lat);
        setUserLng(loc.lng);
        const region: Region = {
          latitude: loc.lat,
          longitude: loc.lng,
          latitudeDelta: 0.04,
          longitudeDelta: 0.04,
        };
        setMapRegion(region);
        mapRef.current?.animateToRegion(region, 800);
        await loadStores(loc.lat, loc.lng);
      } else {
        // Use default region (London) and load mock stores
        await loadStores(mapRegion.latitude, mapRegion.longitude);
      }
    })();
  }, []);

  // Reload stores when selected brands change
  useEffect(() => {
    if (userLat && userLng) {
      loadStores(userLat, userLng);
    }
  }, [selectedBrandIds.join(',')]);

  const loadStores = useCallback(
    async (lat: number, lng: number) => {
      if (selectedBrandIds.length === 0) {
        setStores([]);
        return;
      }
      setLoadingStores(true);
      try {
        const results = await searchStoresForAllBrands(
          selectedBrandIds,
          BRANDS,
          lat,
          lng,
          5000
        );
        setStores(results);
      } finally {
        setLoadingStores(false);
      }
    },
    [selectedBrandIds, setStores, setLoadingStores]
  );

  const handleMyLocation = useCallback(async () => {
    const permitted = await requestLocationPermission();
    if (!permitted) {
      Alert.alert(
        'Location Required',
        'Please enable location access in Settings to find nearby stores.',
        [{ text: 'OK' }]
      );
      return;
    }
    const loc = await getCurrentLocation();
    if (!loc) return;
    setUserLat(loc.lat);
    setUserLng(loc.lng);
    const region: Region = {
      latitude: loc.lat,
      longitude: loc.lng,
      latitudeDelta: 0.04,
      longitudeDelta: 0.04,
    };
    setMapRegion(region);
    mapRef.current?.animateToRegion(region, 600);
    await loadStores(loc.lat, loc.lng);
  }, [loadStores, setMapRegion]);

  const handleSearch = useCallback(async () => {
    if (!searchText.trim()) return;
    setLoadingStores(true);
    const result = await searchByAddress(searchText);
    if (result) {
      const region: Region = {
        latitude: result.lat,
        longitude: result.lng,
        latitudeDelta: 0.04,
        longitudeDelta: 0.04,
      };
      setMapRegion(region);
      mapRef.current?.animateToRegion(region, 800);
      await loadStores(result.lat, result.lng);
    }
    setLoadingStores(false);
  }, [searchText, loadStores, setMapRegion]);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Full-bleed map */}
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_GOOGLE}
        customMapStyle={DARK_MAP_STYLE}
        initialRegion={mapRegion}
        onRegionChangeComplete={setMapRegion}
        showsUserLocation
        showsMyLocationButton={false}
        showsCompass={false}
        toolbarEnabled={false}
      >
        {visibleStores.map((store) => (
          <Marker
            key={store.id}
            coordinate={{ latitude: store.lat, longitude: store.lng }}
            onPress={() => setActiveMarker(store)}
            tracksViewChanges={false}
          >
            <StoreMarker
              brandId={store.brandId}
              isActive={activeMarker?.id === store.id}
            />
          </Marker>
        ))}
      </MapView>

      {/* Floating search bar */}
      <View
        style={[
          styles.searchContainer,
          { top: insets.top + (Platform.OS === 'android' ? 8 : 12) },
        ]}
      >
        <SearchBar
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search city or address…"
          onClear={() => setSearchText('')}
          // @ts-ignore
          onSubmitEditing={handleSearch}
        />
        {isLoadingStores && (
          <ActivityIndicator
            style={styles.loader}
            color={Colors.accent}
            size="small"
          />
        )}
      </View>

      {/* Brand filter chips */}
      {selectedBrandIds.length > 0 && (
        <View style={[styles.chipsContainer, { bottom: activeMarker ? 240 : 100 }]}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsScroll}
          >
            {/* "All" chip */}
            <TouchableOpacity
              style={[
                styles.allChip,
                activeBrandFilters.length === 0 && styles.allChipActive,
              ]}
              onPress={clearBrandFilters}
            >
              <Text
                style={[
                  styles.allChipText,
                  activeBrandFilters.length === 0 && styles.allChipTextActive,
                ]}
              >
                All
              </Text>
            </TouchableOpacity>

            {selectedBrandIds.map((id) => (
              <BrandChip
                key={id}
                brandId={id}
                isActive={activeBrandFilters.includes(id)}
                onPress={toggleBrandFilter}
              />
            ))}
          </ScrollView>
        </View>
      )}

      {/* My Location FAB */}
      <TouchableOpacity
        style={[
          styles.locationFab,
          {
            right: Spacing.base,
            bottom: activeMarker ? 250 : 110,
          },
        ]}
        onPress={handleMyLocation}
        activeOpacity={0.8}
      >
        <Text style={styles.locationFabIcon}>⊕</Text>
      </TouchableOpacity>

      {/* Store count badge */}
      {visibleStores.length > 0 && !activeMarker && (
        <View style={[styles.countBadge, { bottom: 160 }]}>
          <Text style={styles.countBadgeText}>
            {visibleStores.length} store{visibleStores.length !== 1 ? 's' : ''} nearby
          </Text>
        </View>
      )}

      {/* Tap-to-dismiss overlay when sheet is open */}
      {activeMarker && (
        <TouchableOpacity
          style={styles.mapOverlay}
          onPress={() => setActiveMarker(null)}
          activeOpacity={1}
        />
      )}

      {/* Store detail bottom sheet */}
      <StoreBottomSheet
        store={activeMarker}
        onClose={() => setActiveMarker(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  searchContainer: {
    position: 'absolute',
    left: Spacing.base,
    right: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    zIndex: 100,
  },
  loader: {
    position: 'absolute',
    right: 58,
  },
  chipsContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 50,
  },
  chipsScroll: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
  },
  allChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radius.full,
    backgroundColor: Colors.chipBg,
    borderWidth: 1.5,
    borderColor: 'transparent',
    marginRight: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  allChipActive: {
    backgroundColor: Colors.accentSoft,
    borderColor: Colors.accent,
  },
  allChipText: {
    color: Colors.textSecondary,
    fontSize: Typography.sm,
    fontWeight: '600',
  },
  allChipTextActive: {
    color: Colors.accent,
  },
  locationFab: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.bgSurface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    zIndex: 50,
    ...Shadow.card,
  },
  locationFabIcon: {
    fontSize: 22,
    color: Colors.accent,
  },
  countBadge: {
    position: 'absolute',
    alignSelf: 'center',
    backgroundColor: Colors.bgGlass,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: Colors.border,
    zIndex: 50,
  },
  countBadgeText: {
    color: Colors.textSecondary,
    fontSize: Typography.xs,
    fontWeight: '600',
  },
  mapOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 220,
    zIndex: 10,
  },
});
