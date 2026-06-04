import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  Platform,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useBrandStore } from '../../store/useBrandStore';
import { useMapStore } from '../../store/useMapStore';
import {
  BRANDS,
  BRANDS_BY_LETTER,
  getBrandSuggestions,
} from '../../constants/brands';
import { BrandRow } from '../../components/BrandRow';
import { SearchBar } from '../../components/SearchBar';
import { Colors, Typography, Spacing, Radius } from '../../constants/theme';

export default function BrandsScreen() {
  const insets = useSafeAreaInsets();
  const { selectedBrandIds, toggleBrand, isBrandSelected } = useBrandStore();
  const { stores } = useMapStore();

  const [searchQuery, setSearchQuery] = useState('');

  // Store count per brand
  const storeCountMap = useMemo(() => {
    const map: Record<string, number> = {};
    stores.forEach((s) => {
      map[s.brandId] = (map[s.brandId] ?? 0) + 1;
    });
    return map;
  }, [stores]);

  // Smart suggestions
  const suggestions = useMemo(
    () => getBrandSuggestions(selectedBrandIds, 8),
    [selectedBrandIds]
  );

  // Filter brands
  const filteredLetters = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return Object.keys(BRANDS_BY_LETTER).sort();
    return Object.keys(BRANDS_BY_LETTER)
      .sort()
      .filter((letter) =>
        BRANDS_BY_LETTER[letter].some(
          (b) =>
            b.name.toLowerCase().includes(q) ||
            b.category.includes(q)
        )
      );
  }, [searchQuery]);

  const sections = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const result: { title: string; data: (typeof BRANDS)[0][] }[] = [];

    // My Brands section (only when not searching)
    if (!q && selectedBrandIds.length > 0) {
      result.push({
        title: `My Brands (${selectedBrandIds.length})`,
        data: BRANDS.filter((b) => selectedBrandIds.includes(b.id)),
      });
    }

    // Smart suggestions (only when not searching and have selections)
    if (!q && suggestions.length > 0) {
      result.push({
        title: '✨ You Might Also Like',
        data: suggestions,
      });
    }

    // A-Z sections
    filteredLetters.forEach((letter) => {
      const brandsInLetter = q
        ? BRANDS_BY_LETTER[letter].filter(
            (b) =>
              b.name.toLowerCase().includes(q) ||
              b.category.includes(q)
          )
        : BRANDS_BY_LETTER[letter];

      if (brandsInLetter.length > 0) {
        result.push({
          title: letter,
          data: brandsInLetter,
        });
      }
    });

    return result;
  }, [selectedBrandIds, suggestions, filteredLetters, searchQuery]);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Header */}
      <LinearGradient
        colors={['#0D0D1A', Colors.bg]}
        style={[
          styles.header,
          { paddingTop: insets.top + (Platform.OS === 'android' ? 8 : 4) },
        ]}
      >
        <View style={styles.headerRow}>
          <Text style={styles.screenTitle}>Brands</Text>
          {selectedBrandIds.length > 0 && (
            <View style={styles.selectedBadge}>
              <Text style={styles.selectedBadgeText}>
                {selectedBrandIds.length} selected
              </Text>
            </View>
          )}
        </View>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search brands…"
        />
      </LinearGradient>

      {/* Brands list */}
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <BrandRow
            brand={item}
            isSelected={isBrandSelected(item.id)}
            onToggle={toggleBrand}
            storeCount={storeCountMap[item.id]}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + 20 },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>No brands match "{searchQuery}"</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  header: {
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.base,
    gap: Spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  screenTitle: {
    color: Colors.textPrimary,
    fontSize: Typography.xxl,
    fontWeight: '800',
  },
  selectedBadge: {
    backgroundColor: Colors.accentSoft,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: Colors.borderActive,
  },
  selectedBadgeText: {
    color: Colors.accent,
    fontSize: Typography.xs,
    fontWeight: '700',
  },
  sectionHeader: {
    backgroundColor: Colors.bg,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sectionTitle: {
    color: Colors.textMuted,
    fontSize: Typography.xs,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  listContent: {
    paddingHorizontal: Spacing.sm,
  },
  empty: {
    alignItems: 'center',
    paddingTop: Spacing.xxxl * 2,
    gap: Spacing.md,
  },
  emptyEmoji: {
    fontSize: 40,
  },
  emptyText: {
    color: Colors.textMuted,
    fontSize: Typography.base,
    textAlign: 'center',
  },
});
