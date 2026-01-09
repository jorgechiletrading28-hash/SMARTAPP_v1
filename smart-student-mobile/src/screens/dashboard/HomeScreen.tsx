import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import { Card } from '../../components/ui';
import { colors, spacing, typography, borderRadius } from '../../theme';

interface QuickActionProps {
  icon: string;
  label: string;
  color: string;
  onPress: () => void;
}

function QuickAction({ icon, label, color, onPress }: QuickActionProps) {
  return (
    <TouchableOpacity style={styles.quickAction} onPress={onPress}>
      <View style={[styles.quickActionIcon, { backgroundColor: color + '20' }]}>
        <Text style={styles.quickActionEmoji}>{icon}</Text>
      </View>
      <Text style={styles.quickActionLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  trend?: 'up' | 'down' | 'neutral';
  color: string;
}

function StatCard({ title, value, icon, trend, color }: StatCardProps) {
  return (
    <Card style={styles.statCard} variant="elevated">
      <View style={styles.statHeader}>
        <Text style={styles.statIcon}>{icon}</Text>
        {trend && (
          <Text style={[
            styles.trendIndicator,
            { color: trend === 'up' ? colors.success.main : trend === 'down' ? colors.error.main : colors.neutral[500] }
          ]}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}
          </Text>
        )}
      </View>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </Card>
  );
}

export function HomeScreen({ navigation }: any) {
  const { user } = useAuth();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simular recarga de datos
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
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
      case 'admin': return colors.roles.admin.accent;
      case 'teacher': return colors.roles.teacher.accent;
      case 'student': return colors.roles.student.accent;
      case 'guardian': return colors.roles.guardian.accent;
      default: return colors.primary.main;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>{user?.name || 'Usuario'}</Text>
            <View style={[styles.roleBadge, { backgroundColor: getRoleColor() + '20' }]}>
              <Text style={[styles.roleText, { color: getRoleColor() }]}>
                {getRoleLabel()}
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Text style={styles.notificationIcon}>🔔</Text>
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationCount}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <Text style={styles.sectionTitle}>Resumen</Text>
        <View style={styles.statsGrid}>
          {user?.role === 'student' && (
            <>
              <StatCard
                title="Promedio General"
                value="6.2"
                icon="📊"
                trend="up"
                color={colors.success.main}
              />
              <StatCard
                title="Asistencia"
                value="95%"
                icon="✅"
                trend="neutral"
                color={colors.primary.main}
              />
              <StatCard
                title="Tareas Pendientes"
                value="4"
                icon="📝"
                color={colors.warning.main}
              />
              <StatCard
                title="Evaluaciones"
                value="2"
                icon="📋"
                color={colors.secondary.main}
              />
            </>
          )}
          {user?.role === 'teacher' && (
            <>
              <StatCard
                title="Mis Cursos"
                value="5"
                icon="📚"
                color={colors.primary.main}
              />
              <StatCard
                title="Estudiantes"
                value="156"
                icon="👥"
                color={colors.success.main}
              />
              <StatCard
                title="Entregas por Revisar"
                value="12"
                icon="📝"
                color={colors.warning.main}
              />
              <StatCard
                title="Evaluaciones Hoy"
                value="2"
                icon="📋"
                color={colors.secondary.main}
              />
            </>
          )}
          {(user?.role === 'admin' || !user?.role) && (
            <>
              <StatCard
                title="Total Usuarios"
                value="450"
                icon="👥"
                color={colors.primary.main}
              />
              <StatCard
                title="Cursos Activos"
                value="24"
                icon="📚"
                color={colors.success.main}
              />
              <StatCard
                title="Profesores"
                value="35"
                icon="👨‍🏫"
                color={colors.secondary.main}
              />
              <StatCard
                title="Estudiantes"
                value="380"
                icon="🎓"
                color={colors.warning.main}
              />
            </>
          )}
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
        <View style={styles.quickActionsGrid}>
          {user?.role === 'student' && (
            <>
              <QuickAction
                icon="📚"
                label="Mis Tareas"
                color={colors.primary.main}
                onPress={() => navigation.navigate('Tasks')}
              />
              <QuickAction
                icon="📊"
                label="Calificaciones"
                color={colors.success.main}
                onPress={() => navigation.navigate('Grades')}
              />
              <QuickAction
                icon="📅"
                label="Asistencia"
                color={colors.warning.main}
                onPress={() => navigation.navigate('Attendance')}
              />
              <QuickAction
                icon="💬"
                label="Mensajes"
                color={colors.secondary.main}
                onPress={() => navigation.navigate('Messages')}
              />
            </>
          )}
          {user?.role === 'teacher' && (
            <>
              <QuickAction
                icon="➕"
                label="Nueva Tarea"
                color={colors.primary.main}
                onPress={() => {}}
              />
              <QuickAction
                icon="📝"
                label="Calificar"
                color={colors.success.main}
                onPress={() => navigation.navigate('Grades')}
              />
              <QuickAction
                icon="📅"
                label="Asistencia"
                color={colors.warning.main}
                onPress={() => navigation.navigate('Attendance')}
              />
              <QuickAction
                icon="🤖"
                label="Crear con IA"
                color={colors.secondary.main}
                onPress={() => {}}
              />
            </>
          )}
          {(user?.role === 'admin' || !user?.role) && (
            <>
              <QuickAction
                icon="👥"
                label="Usuarios"
                color={colors.primary.main}
                onPress={() => {}}
              />
              <QuickAction
                icon="📚"
                label="Cursos"
                color={colors.success.main}
                onPress={() => {}}
              />
              <QuickAction
                icon="📊"
                label="Reportes"
                color={colors.warning.main}
                onPress={() => {}}
              />
              <QuickAction
                icon="⚙️"
                label="Configuración"
                color={colors.secondary.main}
                onPress={() => navigation.navigate('Profile')}
              />
            </>
          )}
        </View>

        {/* Recent Activity */}
        <Text style={styles.sectionTitle}>Actividad Reciente</Text>
        <Card variant="outlined" style={styles.activityCard}>
          <View style={styles.activityItem}>
            <View style={[styles.activityDot, { backgroundColor: colors.success.main }]} />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Nueva calificación registrada</Text>
              <Text style={styles.activityTime}>Hace 2 horas</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <View style={[styles.activityDot, { backgroundColor: colors.primary.main }]} />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Tarea de Matemáticas asignada</Text>
              <Text style={styles.activityTime}>Hace 5 horas</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <View style={[styles.activityDot, { backgroundColor: colors.warning.main }]} />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Recordatorio: Evaluación mañana</Text>
              <Text style={styles.activityTime}>Ayer</Text>
            </View>
          </View>
        </Card>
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
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  greeting: {
    ...typography.body1,
    color: colors.text.secondary,
  },
  userName: {
    ...typography.h2,
    color: colors.text.primary,
  },
  roleBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  roleText: {
    ...typography.caption,
    fontWeight: '600',
  },
  notificationButton: {
    position: 'relative',
    padding: spacing.sm,
  },
  notificationIcon: {
    fontSize: 28,
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: colors.error.main,
    borderRadius: borderRadius.full,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationCount: {
    color: colors.error.contrast,
    fontSize: 10,
    fontWeight: '700',
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.md,
    marginTop: spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.xs,
  },
  statCard: {
    width: '48%',
    marginHorizontal: '1%',
    marginBottom: spacing.sm,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
  },
  trendIndicator: {
    fontSize: 16,
    fontWeight: '700',
  },
  statValue: {
    ...typography.h2,
    marginVertical: spacing.xs,
  },
  statTitle: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.xs,
  },
  quickAction: {
    width: '23%',
    marginHorizontal: '1%',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  quickActionEmoji: {
    fontSize: 28,
  },
  quickActionLabel: {
    ...typography.caption,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  activityCard: {
    padding: spacing.md,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
    marginRight: spacing.sm,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    ...typography.body2,
    color: colors.text.primary,
  },
  activityTime: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: 2,
  },
});
