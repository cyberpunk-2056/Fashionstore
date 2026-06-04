import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useBrandStore } from '../../store/useBrandStore';
import { BRANDS } from '../../constants/brands';
import { BrandCard } from '../../components/BrandCard';
import { SearchBar } from '../../components/SearchBar';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../constants/theme';

const { width: SCREEN_W } = Dimensions.get('window');
const NUM_COLS = 3;
const CARD_GAP = Spacing.sm;
const CARD_W = (SCREEN_W - Spacing.base * 2 - CARD_GAP * (NUM_COLS - 1)) / NUM_COLS;

export default function OnboardingScreen() {
  const router = useRouter();
  const { selectedBrandIds, toggleBrand, isBrandSelected, setOnboardingComplete } =
    useBrandStore();

  const [searchQuery, setSearchQuery] = useState('');

  const filteredBrands = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return BRANDS;
    return BRANDS.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.category.includes(q) ||
        b.tags.some((t) => t.includes(q))
    );
  }, [searchQuery]);

  const handleContinue = useCallback(() => {
    setOnboardingComplete();
    router.replace('/(tabs)/map');
  }, [router, setOnboardingComplete]);

  const renderItem = useCallback(
    ({ item }: { item: (typeof BRANDS)[0] }) => (
      <View style={{ width: CARD_W }}>
        <BrandCard
          brand={item}
          isSelected={isBrandSelected(item.id)}
          onToggle={toggleBrand}
        />
      </View>
    ),
    [isBrandSelected, toggleBrand]
  );

  const count = selectedBrandIds.length;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Gradient header */}
      <LinearGradient
        colors={['#0D0D1A', '#080810']}
        style={styles.headerGradient}
      >
        <View style={styles.headerContent}>
          <Text style={styles.tagline}>Fashion Finder</Text>
          <Text style={styles.headline}>Your brands,{'\n'}on the map.</Text>
          <Text style={styles.sub}>
            Pick the brands you love. We'll show you their stores nearby.
          </Text>
        </View>

        <View style={styles.searchWrapper}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search brands…"
          />
        </View>
      </LinearGradient>

      {/* Brand grid */}
      <FlatList
        data={filteredBrands}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={NUM_COLS}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No brands found for "{searchQuery}"</Text>
          </View>
        }
      />

      {/* Sticky footer CTA */}
      {count > 0 && (
        <View style={styles.footer}>
          <LinearGradient
            colors={['transparent', Colors.bg]}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
          <TouchableOpacity
            style={styles.cta}
            onPress={handleContinue}
            activeOpacity={0.88}
          >
            <LinearGradient
              colors={['#FF3B5C', '#D4304E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.ctaGradient}
            >
              <Text style={styles.ctaText}>
                Find Stores ({count} brand{count !== 1 ? 's' : ''})
              </Text>
              <Text style={styles.ctaArrow}>→</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  headerGradient: {
    paddingTop: Platform.OS === 'ios' ? 60 : (StatusBar.currentHeight ?? 32) + 16,
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.base,
  },
  headerContent: {
    marginBottom: Spacing.lg,
  },
  tagline: {
    color: Colors.accent,
    fontSize: Typography.sm,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },
  headline: {
    color: Colors.textPrimary,
    fontSize: Typography.xxl,
    fontWeight: '800',
    lineHeight: Typography.xxl * 1.18,
    marginBottom: Spacing.md,
  },
  sub: {
    color: Colors.textSecondary,
    fontSize: Typography.base,
    lineHeight: 22,
  },
  searchWrapper: {
    marginTop: Spacing.sm,
  },
  grid: {
    padding: Spacing.base,
    paddingBottom: 140,
    gap: CARD_GAP,
  },
  row: {
    gap: CARD_GAP,
    justifyContent: 'flex-start',
  },
  empty: {
    alignItems: 'center',
    marginTop: Spacing.xxxl,
  },
  emptyText: {
    color: Colors.textMuted,
    fontSize: Typography.base,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.xl,
    paddingBottom: Platform.OS === 'ios' ? 40 : Spacing.xl,
  },
  cta: {
    borderRadius: Radius.full,
    overflow: 'hidden',
    ...Shadow.accent,
  },
  ctaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 17,
    gap: Spacing.sm,
  },
  ctaText: {
    color: '#fff',
    fontSize: Typography.md,
    fontWeight: '700',
  },
  ctaArrow: {
    color: '#fff',
    fontSize: Typography.md,
    fontWeight: '700',
  },
});
