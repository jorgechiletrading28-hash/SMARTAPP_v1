import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Button } from '../../components/ui';
import { colors, spacing, typography, borderRadius } from '../../theme';

interface TaskItem {
  id: string;
  title: string;
  subject: string;
  subjectColor: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded' | 'overdue';
  type: 'homework' | 'project' | 'evaluation';
  description?: string;
  grade?: number;
}

const mockTasks: TaskItem[] = [
  {
    id: '1',
    title: 'Ejercicios de Álgebra',
    subject: 'Matemáticas',
    subjectColor: colors.subjects.matematicas.accent,
    dueDate: '10/01/2026',
    status: 'pending',
    type: 'homework',
    description: 'Resolver ejercicios del capítulo 5, páginas 120-125',
  },
  {
    id: '2',
    title: 'Ensayo sobre La Iliada',
    subject: 'Lenguaje',
    subjectColor: colors.subjects.lenguaje.accent,
    dueDate: '12/01/2026',
    status: 'pending',
    type: 'project',
    description: 'Ensayo de 3 páginas sobre los personajes principales',
  },
  {
    id: '3',
    title: 'Informe de Laboratorio',
    subject: 'Ciencias',
    subjectColor: colors.subjects.ciencias.accent,
    dueDate: '08/01/2026',
    status: 'submitted',
    type: 'homework',
    description: 'Experimento de fotosíntesis',
  },
  {
    id: '4',
    title: 'Línea de Tiempo',
    subject: 'Historia',
    subjectColor: colors.subjects.historia.accent,
    dueDate: '05/01/2026',
    status: 'graded',
    type: 'project',
    grade: 6.5,
    description: 'Revolución Francesa',
  },
  {
    id: '5',
    title: 'Reading Comprehension',
    subject: 'Inglés',
    subjectColor: colors.subjects.ingles.accent,
    dueDate: '03/01/2026',
    status: 'overdue',
    type: 'homework',
    description: 'Complete exercises from unit 4',
  },
];

type FilterType = 'all' | 'pending' | 'submitted' | 'graded';

export function TasksScreen() {
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('all');

  const getStatusConfig = (status: TaskItem['status']) => {
    switch (status) {
      case 'pending':
        return { label: 'Pendiente', color: colors.warning.main, bg: colors.warning.main + '20' };
      case 'submitted':
        return { label: 'Entregada', color: colors.primary.main, bg: colors.primary.main + '20' };
      case 'graded':
        return { label: 'Calificada', color: colors.success.main, bg: colors.success.main + '20' };
      case 'overdue':
        return { label: 'Atrasada', color: colors.error.main, bg: colors.error.main + '20' };
      default:
        return { label: 'Pendiente', color: colors.neutral[500], bg: colors.neutral[100] };
    }
  };

  const getTypeLabel = (type: TaskItem['type']) => {
    switch (type) {
      case 'homework': return '📝 Tarea';
      case 'project': return '📊 Proyecto';
      case 'evaluation': return '📋 Evaluación';
      default: return '📄 Actividad';
    }
  };

  const filteredTasks = mockTasks.filter(task => {
    if (selectedFilter === 'all') return true;
    return task.status === selectedFilter;
  });

  const pendingCount = mockTasks.filter(t => t.status === 'pending').length;
  const overdueCount = mockTasks.filter(t => t.status === 'overdue').length;

  const renderTaskItem = ({ item }: { item: TaskItem }) => {
    const statusConfig = getStatusConfig(item.status);

    return (
      <Card style={styles.taskCard} variant="outlined">
        <View style={styles.taskHeader}>
          <View style={styles.taskSubject}>
            <View style={[styles.subjectDot, { backgroundColor: item.subjectColor }]} />
            <Text style={styles.subjectText}>{item.subject}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusConfig.bg }]}>
            <Text style={[styles.statusText, { color: statusConfig.color }]}>
              {statusConfig.label}
            </Text>
          </View>
        </View>

        <Text style={styles.taskTitle}>{item.title}</Text>
        {item.description && (
          <Text style={styles.taskDescription} numberOfLines={2}>
            {item.description}
          </Text>
        )}

        <View style={styles.taskFooter}>
          <View style={styles.taskMeta}>
            <Text style={styles.taskType}>{getTypeLabel(item.type)}</Text>
            <Text style={styles.taskDue}>📅 {item.dueDate}</Text>
          </View>
          {item.status === 'graded' && item.grade && (
            <View style={[styles.gradeBadge, { backgroundColor: colors.success.main + '20' }]}>
              <Text style={[styles.gradeText, { color: colors.success.main }]}>
                Nota: {item.grade.toFixed(1)}
              </Text>
            </View>
          )}
          {item.status === 'pending' && (
            <Button
              title="Ver Tarea"
              variant="outline"
              size="sm"
              onPress={() => {}}
            />
          )}
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Mis Tareas</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <Card style={[styles.summaryCard, { backgroundColor: colors.warning.main + '15' }]}>
            <Text style={styles.summaryEmoji}>📝</Text>
            <Text style={[styles.summaryValue, { color: colors.warning.main }]}>{pendingCount}</Text>
            <Text style={styles.summaryLabel}>Pendientes</Text>
          </Card>
          <Card style={[styles.summaryCard, { backgroundColor: colors.error.main + '15' }]}>
            <Text style={styles.summaryEmoji}>⚠️</Text>
            <Text style={[styles.summaryValue, { color: colors.error.main }]}>{overdueCount}</Text>
            <Text style={styles.summaryLabel}>Atrasadas</Text>
          </Card>
          <Card style={[styles.summaryCard, { backgroundColor: colors.success.main + '15' }]}>
            <Text style={styles.summaryEmoji}>✅</Text>
            <Text style={[styles.summaryValue, { color: colors.success.main }]}>
              {mockTasks.filter(t => t.status === 'graded').length}
            </Text>
            <Text style={styles.summaryLabel}>Calificadas</Text>
          </Card>
        </View>

        {/* Filter Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {(['all', 'pending', 'submitted', 'graded'] as FilterType[]).map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[styles.filterChip, selectedFilter === filter && styles.filterChipActive]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[
                styles.filterChipText,
                selectedFilter === filter && styles.filterChipTextActive
              ]}>
                {filter === 'all' ? 'Todas' : 
                 filter === 'pending' ? 'Pendientes' : 
                 filter === 'submitted' ? 'Entregadas' : 'Calificadas'}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Task List */}
        <FlatList
          data={filteredTasks}
          renderItem={renderTaskItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>📭</Text>
              <Text style={styles.emptyText}>No hay tareas en esta categoría</Text>
            </View>
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.background.paper,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  summaryRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  summaryCard: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: spacing.xs,
    padding: spacing.sm,
  },
  summaryEmoji: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  summaryValue: {
    ...typography.h3,
    fontWeight: '700',
  },
  summaryLabel: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  filterScroll: {
    marginBottom: spacing.md,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.neutral[100],
    marginRight: spacing.sm,
  },
  filterChipActive: {
    backgroundColor: colors.primary.main,
  },
  filterChipText: {
    ...typography.body2,
    color: colors.text.secondary,
  },
  filterChipTextActive: {
    color: colors.primary.contrast,
    fontWeight: '600',
  },
  taskCard: {
    marginBottom: spacing.sm,
    padding: spacing.md,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  taskSubject: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subjectDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing.xs,
  },
  subjectText: {
    ...typography.caption,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  statusText: {
    ...typography.caption,
    fontWeight: '600',
  },
  taskTitle: {
    ...typography.body1,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  taskDescription: {
    ...typography.body2,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskType: {
    ...typography.caption,
    color: colors.text.secondary,
    marginRight: spacing.md,
  },
  taskDue: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  gradeBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
  },
  gradeText: {
    ...typography.body2,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyText: {
    ...typography.body1,
    color: colors.text.secondary,
  },
});
