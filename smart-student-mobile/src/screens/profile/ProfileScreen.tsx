import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import { Card, Button } from '../../components/ui';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';

interface ProfileMenuItemProps {
  icon: string;
  title: string;
  subtitle?: string;
  onPress: () => void;
  showArrow?: boolean;
  danger?: boolean;
}

function ProfileMenuItem({ icon, title, subtitle, onPress, showArrow = true, danger = false }: ProfileMenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={[styles.menuIcon, danger && { backgroundColor: colors.error.main + '15' }]}>
        <Text style={styles.menuEmoji}>{icon}</Text>
      </View>
      <View style={styles.menuContent}>
        <Text style={[styles.menuTitle, danger && { color: colors.error.main }]}>{title}</Text>
        {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
      </View>
      {showArrow && <Text style={styles.menuArrow}>›</Text>}
    </TouchableOpacity>
  );
}

export function ProfileScreen({ navigation }: any) {
  const { user, signOut } = useAuth();

  const handleSignOut = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro que deseas cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Cerrar Sesión', style: 'destructive', onPress: signOut },
      ]
    );
  };

  const getRoleLabel = () => {
    switch (user?.role) {
      case 'admin': return 'Administrador';
      case 'teacher': return 'Profesor';
      case 'student': return 'Estudiante';
      case 'guardian': return 'Apoderado';
      default: return 'Usuario';
    }
  };

  const getRoleColor = () => {
    switch (user?.role) {
      case 'admin': return colors.roles.admin;
      case 'teacher': return colors.roles.teacher;
      case 'student': return colors.roles.student;
      case 'guardian': return colors.roles.guardian;
      default: return { bg: colors.neutral[100], text: colors.neutral[700], accent: colors.primary.main };
    }
  };

  const roleColors = getRoleColor();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={[styles.avatarContainer, { borderColor: roleColors.accent }]}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0)?.toUpperCase() || '?'}
            </Text>
          </View>
          <Text style={styles.userName}>{user?.name || 'Usuario'}</Text>
          <Text style={styles.userEmail}>{user?.email || ''}</Text>
          <View style={[styles.roleBadge, { backgroundColor: roleColors.bg }]}>
            <Text style={[styles.roleText, { color: roleColors.text }]}>
              {getRoleLabel()}
            </Text>
          </View>
        </View>

        {/* Academic Info Card (for students) */}
        {user?.role === 'student' && (
          <Card variant="elevated" style={styles.academicCard}>
            <Text style={styles.cardTitle}>Información Académica</Text>
            <View style={styles.academicRow}>
              <View style={styles.academicItem}>
                <Text style={styles.academicLabel}>Curso</Text>
                <Text style={styles.academicValue}>1° Básico A</Text>
              </View>
              <View style={styles.academicItem}>
                <Text style={styles.academicLabel}>RUT</Text>
                <Text style={styles.academicValue}>{user?.rut || '12.345.678-9'}</Text>
              </View>
            </View>
            <View style={styles.academicRow}>
              <View style={styles.academicItem}>
                <Text style={styles.academicLabel}>Promedio</Text>
                <Text style={[styles.academicValue, { color: colors.success.main }]}>6.2</Text>
              </View>
              <View style={styles.academicItem}>
                <Text style={styles.academicLabel}>Asistencia</Text>
                <Text style={[styles.academicValue, { color: colors.primary.main }]}>95%</Text>
              </View>
            </View>
          </Card>
        )}

        {/* Menu Sections */}
        <Card variant="outlined" style={styles.menuCard}>
          <Text style={styles.menuSectionTitle}>Cuenta</Text>
          <ProfileMenuItem
            icon="👤"
            title="Editar Perfil"
            subtitle="Actualiza tu información personal"
            onPress={() => {}}
          />
          <ProfileMenuItem
            icon="🔔"
            title="Notificaciones"
            subtitle="Configura tus alertas"
            onPress={() => {}}
          />
          <ProfileMenuItem
            icon="🔒"
            title="Seguridad"
            subtitle="Cambiar contraseña"
            onPress={() => {}}
          />
        </Card>

        <Card variant="outlined" style={styles.menuCard}>
          <Text style={styles.menuSectionTitle}>Preferencias</Text>
          <ProfileMenuItem
            icon="🌙"
            title="Tema"
            subtitle="Claro"
            onPress={() => {}}
          />
          <ProfileMenuItem
            icon="🌐"
            title="Idioma"
            subtitle="Español"
            onPress={() => {}}
          />
          <ProfileMenuItem
            icon="📱"
            title="Accesibilidad"
            onPress={() => {}}
          />
        </Card>

        <Card variant="outlined" style={styles.menuCard}>
          <Text style={styles.menuSectionTitle}>Soporte</Text>
          <ProfileMenuItem
            icon="❓"
            title="Ayuda"
            subtitle="Centro de ayuda y FAQ"
            onPress={() => {}}
          />
          <ProfileMenuItem
            icon="📧"
            title="Contacto"
            subtitle="Envíanos un mensaje"
            onPress={() => {}}
          />
          <ProfileMenuItem
            icon="ℹ️"
            title="Acerca de"
            subtitle="Smart Student v1.0.0"
            onPress={() => {}}
          />
        </Card>

        {/* Sign Out */}
        <Card variant="outlined" style={styles.menuCard}>
          <ProfileMenuItem
            icon="🚪"
            title="Cerrar Sesión"
            onPress={handleSignOut}
            showArrow={false}
            danger
          />
        </Card>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Smart Student Mobile</Text>
          <Text style={styles.versionText}>Versión 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    backgroundColor: colors.background.paper,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: '700',
    color: colors.primary.contrast,
  },
  userName: {
    ...typography.h2,
    color: colors.text.primary,
  },
  userEmail: {
    ...typography.body2,
    color: colors.text.secondary,
    marginTop: spacing.xs,
  },
  roleBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    marginTop: spacing.sm,
  },
  roleText: {
    ...typography.body2,
    fontWeight: '600',
  },
  academicCard: {
    margin: spacing.md,
  },
  cardTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  academicRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  academicItem: {
    flex: 1,
  },
  academicLabel: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  academicValue: {
    ...typography.body1,
    fontWeight: '600',
    color: colors.text.primary,
  },
  menuCard: {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    padding: 0,
    overflow: 'hidden',
  },
  menuSectionTitle: {
    ...typography.caption,
    color: colors.text.secondary,
    fontWeight: '600',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  menuEmoji: {
    fontSize: 20,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    ...typography.body1,
    color: colors.text.primary,
  },
  menuSubtitle: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  menuArrow: {
    fontSize: 24,
    color: colors.neutral[400],
  },
  footer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  footerText: {
    ...typography.body2,
    color: colors.text.secondary,
  },
  versionText: {
    ...typography.caption,
    color: colors.neutral[400],
    marginTop: spacing.xs,
  },
});
