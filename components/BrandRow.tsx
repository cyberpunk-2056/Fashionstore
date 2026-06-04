import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Platform,
} from 'react-native';
import { Brand } from '../constants/brands';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';

interface BrandRowProps {
  brand: Brand;
  isSelected: boolean;
  onToggle: (id: string) => void;
  storeCount?: number;
}

export function BrandRow({ brand, isSelected, onToggle, storeCount }: BrandRowProps) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={() => onToggle(brand.id)}
      activeOpacity={0.7}
    >
      {/* Brand avatar */}
      <View
        style={[
          styles.avatar,
          {
            backgroundColor: isSelected
              ? `${brand.color}22`
              : Colors.bgGlassLight,
          },
        ]}
      >
        <Text style={[styles.avatarText, { color: isSelected ? brand.color : Colors.textMuted }]}>
          {brand.name[0]}
        </Text>
      </View>

      {/* Name + meta */}
      <View style={styles.info}>
        <Text style={[styles.name, isSelected && styles.nameSelected]}>
          {brand.name}
        </Text>
        {storeCount !== undefined && storeCount > 0 && (
          <Text style={styles.count}>
            {storeCount} store{storeCount !== 1 ? 's' : ''} nearby
          </Text>
        )}
      </View>

      {/* Toggle */}
      <Switch
        value={isSelected}
        onValueChange={() => onToggle(brand.id)}
        trackColor={{
          false: Colors.bgGlassLight,
          true: brand.color,
        }}
        thumbColor={Platform.OS === 'android' ? (isSelected ? '#fff' : Colors.textMuted) : undefined}
        ios_backgroundColor={Colors.bgGlassLight}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
    borderRadius: Radius.md,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: Typography.lg,
    fontWeight: '700',
  },
  info: {
    flex: 1,
  },
  name: {
    color: Colors.textSecondary,
    fontSize: Typography.base,
    fontWeight: '500',
  },
  nameSelected: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  count: {
    color: Colors.textMuted,
    fontSize: Typography.xs,
    marginTop: 2,
  },
});
