import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { getBrandById } from '../constants/brands';
import { Colors, Typography, Radius, Spacing } from '../constants/theme';

interface BrandChipProps {
  brandId: string;
  isActive: boolean;
  onPress: (id: string) => void;
}

export function BrandChip({ brandId, isActive, onPress }: BrandChipProps) {
  const brand = getBrandById(brandId);
  if (!brand) return null;

  return (
    <TouchableOpacity
      style={[
        styles.chip,
        isActive && {
          backgroundColor: `${brand.color}28`,
          borderColor: brand.color,
        },
      ]}
      onPress={() => onPress(brandId)}
      activeOpacity={0.75}
    >
      <Text
        style={[
          styles.initial,
          { color: isActive ? brand.color : Colors.textMuted },
        ]}
      >
        {brand.name[0]}
      </Text>
      <Text
        style={[
          styles.label,
          isActive && { color: Colors.textPrimary },
        ]}
      >
        {brand.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radius.full,
    backgroundColor: Colors.chipBg,
    borderWidth: 1.5,
    borderColor: 'transparent',
    marginRight: Spacing.sm,
  },
  initial: {
    fontSize: Typography.sm,
    fontWeight: '700',
  },
  label: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
});
