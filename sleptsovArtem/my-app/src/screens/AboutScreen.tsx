import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, fonts, radius, shadows, spacing } from '../theme';
import { useAuth } from '../auth/AuthContext';

export default function AboutScreen() {
  const { user, signOut } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>О приложении</Text>
        <Text style={styles.description}>
          Учебный проект по мобильной разработке на React Native и Expo.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Выполнил</Text>
        <Text style={styles.author}>Слепцов Артём</Text>
        <Text style={styles.group}>Б-ФИИТ-23</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Вы вошли как</Text>
        <Text style={styles.email}>{user.email}</Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Выйти из аккаунта"
          onPress={signOut}
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.logoutPressed,
          ]}
        >
          <Text style={styles.logoutText}>Выйти</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  card: {
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: colors.text,
  },
  description: {
    marginTop: spacing.sm,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textMuted,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xl,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 10,
    letterSpacing: 1.3,
    textTransform: 'uppercase',
    color: colors.textSoft,
  },
  author: {
    marginTop: spacing.xs,
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.text,
  },
  group: {
    marginTop: 2,
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.textMuted,
  },
  email: {
    marginTop: spacing.xs,
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
  },
  logoutButton: {
    width: '100%',
    minHeight: 46,
    marginTop: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  logoutPressed: {
    backgroundColor: colors.surfaceMuted,
  },
  logoutText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.primary,
  },
});
