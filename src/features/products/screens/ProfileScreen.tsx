import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../../shared/contexts';
import { colors, radius, spacing, typography } from '../../../shared/theme';

export function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Perfil</Text>
      </View>

      <View style={styles.avatarSection}>
        {user?.image ? (
          <Image source={{ uri: user.image }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitial}>
              {user?.firstName?.[0] ?? 'U'}
            </Text>
          </View>
        )}
        <Text style={styles.fullName}>
          {user?.firstName} {user?.lastName}
        </Text>
        <Text style={styles.username}>@{user?.username}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.infoCard}>
        <InfoRow label="ID" value={String(user?.id ?? '-')} />
        <InfoRow label="Usuario" value={user?.username ?? '-'} />
        <InfoRow label="Correo" value={user?.email ?? '-'} />
      </View>

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={logout}
        activeOpacity={0.85}>
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },

  header: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: colors.text },

  avatarSection: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    backgroundColor: colors.white,
    marginBottom: spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    marginBottom: spacing.sm,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  avatarInitial: { fontSize: 32, fontWeight: '700', color: colors.white },
  fullName: { fontSize: 20, fontWeight: '700', color: colors.text },
  username: {
    ...typography.label,
    color: colors.primary,
    marginTop: 2,
  },
  email: {
    ...typography.subtitle,
    color: colors.textSecondary,
    marginTop: 4,
  },

  infoCard: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginBottom: spacing.xl,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: { ...typography.label, color: colors.textSecondary },
  infoValue: {
    ...typography.label,
    color: colors.text,
    fontWeight: '600',
    maxWidth: '60%',
  },

  logoutBtn: {
    marginHorizontal: spacing.lg,
    backgroundColor: '#FEE2E2',
    borderRadius: radius.sm,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: { color: '#EF4444', fontWeight: '700', fontSize: 15 },
});
