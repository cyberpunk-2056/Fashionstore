import React, { useCallback, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
  Animated,
} from 'react-native';
import { StoreLocation } from '../store/useMapStore';
import { getBrandById } from '../constants/brands';
import { formatDistance } from '../services/locationService';
import { Colors, Typography, Spacing, Radius, Shadow } from '../constants/theme';

interface StoreBottomSheetProps {
  store: StoreLocation | null;
  onClose: () => void;
}

export function StoreBottomSheet({ store, onClose }: StoreBottomSheetProps) {
  const slideAnim = useRef(new Animated.Value(300)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (store) {
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          damping: 18,
          stiffness: 220,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 300,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [store]);

  const handleDirections = useCallback(() => {
    if (!store) return;
    const query = `${store.lat},${store.lng}`;
    const label = encodeURIComponent(store.name);
    const url =
      Platform.OS === 'ios'
        ? `maps://app?daddr=${query}&q=${label}`
        : `geo:${query}?q=${query}(${label})`;
    Linking.openURL(url);
  }, [store]);

  const handleCall = useCallback(() => {
    if (!store?.phone) return;
    Linking.openURL(`tel:${store.phone}`);
  }, [store]);

  const brand = store ? getBrandById(store.brandId) : null;

  return (
    <Animated.View
      style={[
        styles.container,
        { transform: [{ translateY: slideAnim }], opacity: opacityAnim },
        !store && styles.hidden,
      ]}
      pointerEvents={store ? 'auto' : 'none'}
    >
      {/* Drag handle */}
      <View style={styles.handle} />

      {/* Header */}
      <View style={styles.header}>
        <View
          style={[
            styles.brandBadge,
            { backgroundColor: brand ? `${brand.color}22` : Colors.bgCard },
          ]}
        >
          <Text
            style={[
              styles.brandInitial,
              { color: brand?.color ?? Colors.accent },
            ]}
          >
            {brand?.name[0] ?? '?'}
          </Text>
        </View>

        <View style={styles.headerText}>
          <Text style={styles.storeName} numberOfLines={1}>
            {store?.name}
          </Text>
          <Text style={styles.brandName}>{brand?.name}</Text>
        </View>

        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Text style={styles.closeBtnText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Address row */}
      <View style={styles.row}>
        <Text style={styles.rowIcon}>📍</Text>
        <Text style={styles.rowText}>{store?.address}</Text>
      </View>

      {store?.distance !== undefined && (
        <View style={styles.row}>
          <Text style={styles.rowIcon}>📏</Text>
          <Text style={styles.rowText}>{formatDistance(store.distance)} away</Text>
        </View>
      )}

      {store?.phone && (
        <View style={styles.row}>
          <Text style={styles.rowIcon}>📞</Text>
          <Text style={styles.rowText}>{store.phone}</Text>
        </View>
      )}

      {/* Action buttons */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[
            styles.actionBtn,
            styles.actionBtnPrimary,
            { backgroundColor: brand?.color ?? Colors.accent },
          ]}
          onPress={handleDirections}
        >
          <Text style={styles.actionBtnText}>Get Directions</Text>
        </TouchableOpacity>

        {store?.phone && (
          <TouchableOpacity
            style={[styles.actionBtn, styles.actionBtnSecondary]}
            onPress={handleCall}
          >
            <Text style={styles.actionBtnTextSecondary}>Call Store</Text>
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.bgSurface,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: Spacing.xl,
    paddingTop: Spacing.md,
    ...Shadow.float,
    borderWidth: 1,
    borderColor: Colors.border,
    borderBottomWidth: 0,
  },
  hidden: {
    display: 'none',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.textMuted,
    alignSelf: 'center',
    marginBottom: Spacing.base,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.base,
  },
  brandBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandInitial: {
    fontSize: Typography.xl,
    fontWeight: '700',
  },
  headerText: {
    flex: 1,
  },
  storeName: {
    color: Colors.textPrimary,
    fontSize: Typography.md,
    fontWeight: '700',
  },
  brandName: {
    color: Colors.textSecondary,
    fontSize: Typography.sm,
    fontWeight: '500',
    marginTop: 2,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.bgGlassLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  rowIcon: {
    fontSize: 15,
    marginTop: 1,
  },
  rowText: {
    flex: 1,
    color: Colors.textSecondary,
    fontSize: Typography.sm,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.base,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnPrimary: {
    ...Shadow.accent,
  },
  actionBtnSecondary: {
    backgroundColor: Colors.bgGlassLight,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionBtnText: {
    color: '#fff',
    fontSize: Typography.sm,
    fontWeight: '700',
  },
  actionBtnTextSecondary: {
    color: Colors.textPrimary,
    fontSize: Typography.sm,
    fontWeight: '600',
  },
});
