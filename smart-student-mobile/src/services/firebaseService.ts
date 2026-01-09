import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy,
  limit,
  Timestamp,
  DocumentData 
} from 'firebase/firestore';
import { getFirebaseDb } from '../config/firebase';
import { Grade, Task, Attendance, Notification, User } from '../types';

// Helper to convert Firestore timestamps
const toDate = (timestamp: Timestamp | Date | null): Date => {
  if (!timestamp) return new Date();
  if (timestamp instanceof Timestamp) return timestamp.toDate();
  return timestamp;
};

/**
 * Fetch user grades from Firestore
 */
export async function fetchUserGrades(userId: string, options?: {
  subjectId?: string;
  semester?: number;
  limit?: number;
}): Promise<Grade[]> {
  const db = getFirebaseDb();
  if (!db) throw new Error('Firebase not initialized');

  try {
    let q = query(
      collection(db, 'grades'),
      where('studentId', '==', userId),
      orderBy('date', 'desc')
    );

    if (options?.subjectId) {
      q = query(q, where('subjectId', '==', options.subjectId));
    }

    if (options?.limit) {
      q = query(q, limit(options.limit));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      date: toDate(doc.data().date),
      createdAt: toDate(doc.data().createdAt),
      updatedAt: toDate(doc.data().updatedAt),
    })) as Grade[];
  } catch (error) {
    console.error('Error fetching grades:', error);
    throw error;
  }
}

/**
 * Fetch user tasks from Firestore
 */
export async function fetchUserTasks(userId: string, options?: {
  status?: 'pending' | 'submitted' | 'graded' | 'overdue';
  subjectId?: string;
  limit?: number;
}): Promise<Task[]> {
  const db = getFirebaseDb();
  if (!db) throw new Error('Firebase not initialized');

  try {
    // First get student's course and section
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (!userDoc.exists()) throw new Error('User not found');
    
    const userData = userDoc.data();
    const { courseId, sectionId } = userData;

    let q = query(
      collection(db, 'tasks'),
      where('courseId', '==', courseId),
      where('sectionId', '==', sectionId),
      orderBy('dueDate', 'desc')
    );

    if (options?.subjectId) {
      q = query(q, where('subjectId', '==', options.subjectId));
    }

    if (options?.limit) {
      q = query(q, limit(options.limit));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      dueDate: toDate(doc.data().dueDate),
      createdAt: toDate(doc.data().createdAt),
      updatedAt: toDate(doc.data().updatedAt),
    })) as Task[];
  } catch (error) {
    console.error('Error fetching tasks:', error);
    throw error;
  }
}

/**
 * Fetch user attendance from Firestore
 */
export async function fetchUserAttendance(userId: string, options?: {
  startDate?: Date;
  endDate?: Date;
  limit?: number;
}): Promise<Attendance[]> {
  const db = getFirebaseDb();
  if (!db) throw new Error('Firebase not initialized');

  try {
    let q = query(
      collection(db, 'attendance'),
      where('studentId', '==', userId),
      orderBy('date', 'desc')
    );

    if (options?.startDate) {
      q = query(q, where('date', '>=', Timestamp.fromDate(options.startDate)));
    }

    if (options?.endDate) {
      q = query(q, where('date', '<=', Timestamp.fromDate(options.endDate)));
    }

    if (options?.limit) {
      q = query(q, limit(options.limit));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      date: toDate(doc.data().date),
      createdAt: toDate(doc.data().createdAt),
    })) as Attendance[];
  } catch (error) {
    console.error('Error fetching attendance:', error);
    throw error;
  }
}

/**
 * Fetch user notifications from Firestore
 */
export async function fetchUserNotifications(userId: string, options?: {
  unreadOnly?: boolean;
  limit?: number;
}): Promise<Notification[]> {
  const db = getFirebaseDb();
  if (!db) throw new Error('Firebase not initialized');

  try {
    let q = query(
      collection(db, 'notifications'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );

    if (options?.unreadOnly) {
      q = query(q, where('isRead', '==', false));
    }

    if (options?.limit) {
      q = query(q, limit(options.limit));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: toDate(doc.data().createdAt),
    })) as Notification[];
  } catch (error) {
    console.error('Error fetching notifications:', error);
    throw error;
  }
}

/**
 * Calculate student statistics
 */
export async function calculateStudentStats(userId: string): Promise<{
  averageGrade: number;
  attendanceRate: number;
  pendingTasks: number;
  completedTasks: number;
}> {
  try {
    const [grades, attendance, tasks] = await Promise.all([
      fetchUserGrades(userId),
      fetchUserAttendance(userId),
      fetchUserTasks(userId),
    ]);

    // Calculate average grade
    const averageGrade = grades.length > 0
      ? grades.reduce((sum, g) => sum + g.value, 0) / grades.length
      : 0;

    // Calculate attendance rate
    const presentDays = attendance.filter(a => a.status === 'present' || a.status === 'late').length;
    const attendanceRate = attendance.length > 0
      ? (presentDays / attendance.length) * 100
      : 100;

    // Count tasks
    const pendingTasks = tasks.filter(t => t.status === 'pending' || t.status === 'in_progress').length;
    const completedTasks = tasks.filter(t => t.status === 'completed').length;

    return {
      averageGrade: Math.round(averageGrade * 10) / 10,
      attendanceRate: Math.round(attendanceRate),
      pendingTasks,
      completedTasks,
    };
  } catch (error) {
    console.error('Error calculating stats:', error);
    return {
      averageGrade: 0,
      attendanceRate: 0,
      pendingTasks: 0,
      completedTasks: 0,
    };
  }
}
