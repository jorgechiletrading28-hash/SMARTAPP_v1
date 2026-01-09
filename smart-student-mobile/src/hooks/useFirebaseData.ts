import { useState, useEffect, useCallback } from 'react';
import { 
  fetchUserGrades, 
  fetchUserTasks, 
  fetchUserAttendance, 
  fetchUserNotifications,
  calculateStudentStats 
} from '../services/firebaseService';
import { Grade, Task, Attendance, Notification } from '../types';
import { useAuth } from '../contexts/AuthContext';

/**
 * Hook to fetch and manage user grades
 */
export function useGrades(options?: { subjectId?: string; limit?: number }) {
  const { user } = useAuth();
  const [grades, setGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!user?.id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchUserGrades(user.id, options);
      setGrades(data);
    } catch (e: any) {
      setError(e.message || 'Error al cargar calificaciones');
    } finally {
      setLoading(false);
    }
  }, [user?.id, options?.subjectId, options?.limit]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { grades, loading, error, refresh };
}

/**
 * Hook to fetch and manage user tasks
 */
export function useTasks(options?: { status?: string; subjectId?: string; limit?: number }) {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!user?.id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchUserTasks(user.id, options as any);
      setTasks(data);
    } catch (e: any) {
      setError(e.message || 'Error al cargar tareas');
    } finally {
      setLoading(false);
    }
  }, [user?.id, options?.status, options?.subjectId, options?.limit]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { tasks, loading, error, refresh };
}

/**
 * Hook to fetch and manage user attendance
 */
export function useAttendance(options?: { startDate?: Date; endDate?: Date; limit?: number }) {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!user?.id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchUserAttendance(user.id, options);
      setAttendance(data);
    } catch (e: any) {
      setError(e.message || 'Error al cargar asistencia');
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { attendance, loading, error, refresh };
}

/**
 * Hook to fetch and manage user notifications
 */
export function useNotifications(options?: { unreadOnly?: boolean; limit?: number }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);

  const refresh = useCallback(async () => {
    if (!user?.id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchUserNotifications(user.id, options);
      setNotifications(data);
      setUnreadCount(data.filter(n => !n.isRead).length);
    } catch (e: any) {
      setError(e.message || 'Error al cargar notificaciones');
    } finally {
      setLoading(false);
    }
  }, [user?.id, options?.unreadOnly, options?.limit]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { notifications, loading, error, refresh, unreadCount };
}

/**
 * Hook to fetch student dashboard statistics
 */
export function useStudentStats() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    averageGrade: 0,
    attendanceRate: 0,
    pendingTasks: 0,
    completedTasks: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!user?.id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await calculateStudentStats(user.id);
      setStats(data);
    } catch (e: any) {
      setError(e.message || 'Error al cargar estadísticas');
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { stats, loading, error, refresh };
}
