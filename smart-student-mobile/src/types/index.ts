/**
 * Tipos para el sistema educativo - Smart Student Mobile
 */

export type UserRole = 'student' | 'teacher' | 'admin' | 'guardian';

export interface User {
  id: string;
  uniqueCode: string;
  username: string;
  name: string;
  email: string;
  rut?: string;
  role: UserRole;
  isActive: boolean;
  courseId?: string;
  sectionId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Course {
  id: string;
  uniqueCode: string;
  name: string;
  level: 'basica' | 'media';
  description?: string;
  sections: Section[];
  subjects: Subject[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Section {
  id: string;
  uniqueCode: string;
  name: string;
  courseId: string;
  studentCount: number;
  maxStudents?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Subject {
  id: string;
  uniqueCode: string;
  name: string;
  abbreviation?: string;
  description?: string;
  courseId: string;
  color?: string;
  bgColor?: string;
  textColor?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Student extends User {
  role: 'student';
  courseId: string;
  sectionId: string;
}

export interface Teacher extends User {
  role: 'teacher';
  assignedSections: TeacherAssignment[];
}

export interface TeacherAssignment {
  teacherId: string;
  sectionId: string;
  subjectId: string;
  isActive: boolean;
  assignedAt: Date;
}

export interface Grade {
  id: string;
  studentId: string;
  subjectId: string;
  courseId: string;
  sectionId: string;
  value: number;
  type: 'exam' | 'quiz' | 'homework' | 'project' | 'participation';
  description?: string;
  date: Date;
  teacherId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Attendance {
  id: string;
  studentId: string;
  courseId: string;
  sectionId: string;
  date: Date;
  status: 'present' | 'absent' | 'late' | 'excused';
  notes?: string;
  teacherId: string;
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  subjectId: string;
  courseId: string;
  sectionId: string;
  teacherId: string;
  dueDate: Date;
  type: 'homework' | 'project' | 'evaluation' | 'activity';
  status: 'pending' | 'in_progress' | 'completed' | 'overdue';
  maxScore?: number;
  attachments?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TaskSubmission {
  id: string;
  taskId: string;
  studentId: string;
  content?: string;
  attachments?: string[];
  submittedAt: Date;
  score?: number;
  feedback?: string;
  status: 'submitted' | 'graded' | 'late';
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'task' | 'grade' | 'attendance' | 'message' | 'system';
  isRead: boolean;
  relatedId?: string;
  createdAt: Date;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  subject: string;
  content: string;
  isRead: boolean;
  createdAt: Date;
}
