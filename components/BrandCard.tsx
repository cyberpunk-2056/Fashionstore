import React, { useCallback } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
  View,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { Brand } from '../constants/brands';
import { Colors, Typography, Radius, Spacing } from '../constants/theme';

interface BrandCardProps {
  brand: Brand;
  isSelected: boolean;
  onToggle: (id: string) => void;
}

export function BrandCard({ brand, isSelected, onToggle }: BrandCardProps) {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.94,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        damping: 12,
        stiffness: 200,
      }),
    ]).start();
    onToggle(brand.id);
  }, [brand.id, onToggle, scaleAnim]);

  const initial = brand.name[0].toUpperCase();

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        style={[
          styles.card,
          isSelected && styles.cardSelected,
          { borderColor: isSelected ? brand.color : Colors.border },
        ]}
        onPress={handlePress}
        activeOpacity={0.9}
      >
        {/* Brand initial avatar */}
        <View
          style={[
            styles.avatar,
            {
              backgroundColor: isSelected
                ? brand.color
                : `${brand.color}22`,
            },
          ]}
        >
          <Text
            style={[
              styles.avatarText,
              { color: isSelected ? '#fff' : brand.color },
            ]}
          >
            {initial}
          </Text>
        </View>

        <Text
          style={[styles.name, isSelected && styles.nameSelected]}
          numberOfLines={1}
        >
          {brand.name}
        </Text>

        {/* Selected indicator */}
        {isSelected && (
          <View style={[styles.checkBadge, { backgroundColor: brand.color }]}>
            <Text style={styles.checkText}>✓</Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
    borderColor: Colors.border,
    padding: Spacing.md,
    alignItems: 'center',
    width: '100%',
    minHeight: 100,
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  cardSelected: {
    backgroundColor: Colors.bgSurface,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: Typography.lg,
    fontWeight: '700',
  },
  name: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
    textAlign: 'center',
  },
  nameSelected: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  checkBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
});
