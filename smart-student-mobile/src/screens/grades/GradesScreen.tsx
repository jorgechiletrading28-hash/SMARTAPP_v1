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
import { Card } from '../../components/ui';
import { colors, spacing, typography, borderRadius } from '../../theme';

interface GradeItem {
  id: string;
  subject: string;
  subjectColor: string;
  grade: number;
  type: string;
  description: string;
  date: string;
  teacher: string;
}

const mockGrades: GradeItem[] = [
  {
    id: '1',
    subject: 'Matemáticas',
    subjectColor: colors.subjects.matematicas.accent,
    grade: 6.5,
    type: 'Evaluación',
    description: 'Ecuaciones de primer grado',
    date: '08/01/2026',
    teacher: 'Prof. García',
  },
  {
    id: '2',
    subject: 'Lenguaje',
    subjectColor: colors.subjects.lenguaje.accent,
    grade: 5.8,
    type: 'Trabajo',
    description: 'Análisis literario',
    date: '07/01/2026',
    teacher: 'Prof. Martínez',
  },
  {
    id: '3',
    subject: 'Ciencias',
    subjectColor: colors.subjects.ciencias.accent,
    grade: 7.0,
    type: 'Prueba',
    description: 'Sistema digestivo',
    date: '06/01/2026',
    teacher: 'Prof. López',
  },
  {
    id: '4',
    subject: 'Historia',
    subjectColor: colors.subjects.historia.accent,
    grade: 6.2,
    type: 'Tarea',
    description: 'Revolución Industrial',
    date: '05/01/2026',
    teacher: 'Prof. Sánchez',
  },
  {
    id: '5',
    subject: 'Inglés',
    subjectColor: colors.subjects.ingles.accent,
    grade: 6.8,
    type: 'Oral',
    description: 'Presentación oral',
    date: '04/01/2026',
    teacher: 'Prof. Williams',
  },
];

const subjectAverages = [
  { subject: 'Matemáticas', average: 6.3, color: colors.subjects.matematicas.accent },
  { subject: 'Lenguaje', average: 5.9, color: colors.subjects.lenguaje.accent },
  { subject: 'Ciencias', average: 6.7, color: colors.subjects.ciencias.accent },
  { subject: 'Historia', average: 6.1, color: colors.subjects.historia.accent },
  { subject: 'Inglés', average: 6.5, color: colors.subjects.ingles.accent },
  { subject: 'Ed. Física', average: 7.0, color: colors.subjects.educacionFisica.accent },
];

export function GradesScreen() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'semester1' | 'semester2'>('all');

  const getGradeColor = (grade: number) => {
    if (grade >= 6.0) return colors.success.main;
    if (grade >= 5.0) return colors.warning.main;
    return colors.error.main;
  };

  const renderGradeItem = ({ item }: { item: GradeItem }) => (
    <Card style={styles.gradeCard} variant="outlined">
      <View style={styles.gradeHeader}>
        <View style={styles.subjectInfo}>
          <View style={[styles.subjectDot, { backgroundColor: item.subjectColor }]} />
          <Text style={styles.subjectName}>{item.subject}</Text>
        </View>
        <View style={[styles.gradeBox, { backgroundColor: getGradeColor(item.grade) + '20' }]}>
          <Text style={[styles.gradeValue, { color: getGradeColor(item.grade) }]}>
            {item.grade.toFixed(1)}
          </Text>
        </View>
      </View>
      <Text style={styles.gradeDescription}>{item.description}</Text>
      <View style={styles.gradeFooter}>
        <Text style={styles.gradeType}>{item.type}</Text>
        <Text style={styles.gradeDate}>{item.date}</Text>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Calificaciones</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* General Average Card */}
        <Card variant="elevated" style={styles.averageCard}>
          <View style={styles.averageContent}>
            <View>
              <Text style={styles.averageLabel}>Promedio General</Text>
              <Text style={styles.averagePeriod}>Año 2026</Text>
            </View>
            <View style={styles.averageValueContainer}>
              <Text style={[styles.averageValue, { color: colors.success.main }]}>6.2</Text>
              <Text style={styles.averageScale}>/7.0</Text>
            </View>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '88%', backgroundColor: colors.success.main }]} />
          </View>
        </Card>

        {/* Filter Tabs */}
        <View style={styles.filterTabs}>
          {(['all', 'semester1', 'semester2'] as const).map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[styles.filterTab, selectedFilter === filter && styles.filterTabActive]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[
                styles.filterTabText,
                selectedFilter === filter && styles.filterTabTextActive
              ]}>
                {filter === 'all' ? 'Todas' : filter === 'semester1' ? '1er Sem' : '2do Sem'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Subject Averages */}
        <Text style={styles.sectionTitle}>Promedio por Asignatura</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.subjectScroll}>
          {subjectAverages.map((item, index) => (
            <Card key={index} style={styles.subjectCard} variant="outlined">
              <View style={[styles.subjectIcon, { backgroundColor: item.color + '20' }]}>
                <Text style={[styles.subjectAverage, { color: item.color }]}>
                  {item.average.toFixed(1)}
                </Text>
              </View>
              <Text style={styles.subjectCardName} numberOfLines={1}>
                {item.subject}
              </Text>
            </Card>
          ))}
        </ScrollView>

        {/* Recent Grades */}
        <Text style={styles.sectionTitle}>Calificaciones Recientes</Text>
        <FlatList
          data={mockGrades}
          renderItem={renderGradeItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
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
  averageCard: {
    backgroundColor: colors.primary.main,
    marginBottom: spacing.md,
  },
  averageContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  averageLabel: {
    ...typography.body1,
    color: colors.primary.contrast,
    opacity: 0.9,
  },
  averagePeriod: {
    ...typography.caption,
    color: colors.primary.contrast,
    opacity: 0.7,
  },
  averageValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  averageValue: {
    fontSize: 40,
    fontWeight: '700',
    color: colors.primary.contrast,
  },
  averageScale: {
    ...typography.body1,
    color: colors.primary.contrast,
    opacity: 0.7,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
  filterTabs: {
    flexDirection: 'row',
    backgroundColor: colors.neutral[100],
    borderRadius: borderRadius.lg,
    padding: spacing.xs,
    marginBottom: spacing.lg,
  },
  filterTab: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: borderRadius.md,
  },
  filterTabActive: {
    backgroundColor: colors.background.paper,
  },
  filterTabText: {
    ...typography.body2,
    color: colors.text.secondary,
  },
  filterTabTextActive: {
    color: colors.primary.main,
    fontWeight: '600',
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  subjectScroll: {
    marginBottom: spacing.lg,
    marginHorizontal: -spacing.md,
    paddingHorizontal: spacing.md,
  },
  subjectCard: {
    width: 90,
    alignItems: 'center',
    marginRight: spacing.sm,
    padding: spacing.sm,
  },
  subjectIcon: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  subjectAverage: {
    ...typography.h4,
    fontWeight: '700',
  },
  subjectCardName: {
    ...typography.caption,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  gradeCard: {
    marginBottom: spacing.sm,
    padding: spacing.md,
  },
  gradeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  subjectInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subjectDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: spacing.xs,
  },
  subjectName: {
    ...typography.body1,
    fontWeight: '600',
    color: colors.text.primary,
  },
  gradeBox: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
  },
  gradeValue: {
    ...typography.h4,
    fontWeight: '700',
  },
  gradeDescription: {
    ...typography.body2,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  gradeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  gradeType: {
    ...typography.caption,
    color: colors.primary.main,
    fontWeight: '500',
  },
  gradeDate: {
    ...typography.caption,
    color: colors.text.disabled,
  },
});
