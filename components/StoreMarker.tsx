import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getBrandById } from '../constants/brands';
import { Colors, Typography } from '../constants/theme';

interface StoreMarkerProps {
  brandId: string;
  isActive?: boolean;
}

export function StoreMarker({ brandId, isActive }: StoreMarkerProps) {
  const brand = getBrandById(brandId);
  const color = brand?.color ?? Colors.accent;
  const initial = (brand?.name?.[0] ?? '?').toUpperCase();

  return (
    <View style={[styles.wrapper, isActive && styles.wrapperActive]}>
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: color,
            borderColor: isActive ? '#fff' : `${color}55`,
            transform: [{ scale: isActive ? 1.2 : 1 }],
          },
        ]}
      >
        <Text style={styles.initial}>{initial}</Text>
      </View>
      {/* Teardrop tail */}
      <View style={[styles.tail, { borderTopColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
  },
  wrapperActive: {
    zIndex: 999,
  },
  bubble: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  initial: {
    color: '#fff',
    fontSize: Typography.base,
    fontWeight: '700',
  },
  tail: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginTop: -1,
  },
});
