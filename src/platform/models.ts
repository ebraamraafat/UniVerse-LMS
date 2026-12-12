export type EntityId = string;
export type StaffTitle = 'Doctor' | 'Teaching Assistant';
export type CourseType = 'Required' | 'Elective';
export type SessionType = 'Lecture' | 'Section' | 'Lab';
export type EnrollmentStatus = 'Pending' | 'Approved' | 'Rejected' | 'Dropped' | 'Failed' | 'Completed';
export type ExamType = 'Midterm' | 'Practical' | 'Final';

export interface AcademicSemester {
  semesterId: EntityId;
  semesterCode: 'Fall' | 'Spring' | 'Summer';
  academicYear: string;
  startDate: string;
  endDate: string;
  regStartDate: string;
  registerEndDate: string;
}

/** A shared university course. Department placement belongs in StudyPlan. */
export interface Course {
  courseId: EntityId;
  courseCode: string;
  courseNameAr: string;
  courseNameEn: string;
  courseHour: number;
  description?: string;
  hasLab: boolean;
  isDeleted: boolean;
}

export interface StudyPlan {
  planId: EntityId;
  deptId: EntityId;
  bylawId: EntityId;
  courseId: EntityId;
  semesterId: EntityId;
  academicLevel: number;
  courseType: CourseType;
}

export interface StudentEnrollment {
  enrollmentId: EntityId;
  studentId: EntityId;
  courseId: EntityId;
  sectionId: EntityId;
  enrollmentStatus: EnrollmentStatus;
  attemptNo: number;
  retakeOfEnrollmentId?: EntityId | null;
  enrollmentReason?: string | null;
}

export interface TimeSlot {
  timetableId: EntityId;
  courseId: EntityId;
  instructorId: EntityId;
  hallId: EntityId;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  sessionType: SessionType;
  slotNumber: number;
  recurrencePattern?: string | null;
  sectionIds: EntityId[];
}

export interface AttendanceSession {
  sessionId: EntityId;
  timetableId: EntityId;
  actualHallId: EntityId;
  sessionDate: string;
  weekNumber: number;
  actualStartTime: string;
  actualEndTime: string;
  qrTokenHash?: string | null;
  qrExpiresAt?: string | null;
}

export interface GradeComponents {
  midterm: number;
  doctor: number;
  ta: number;
  finalExam: number;
  lab?: number | null;
}

export interface ExamSchedule {
  examId: EntityId;
  courseId: EntityId;
  semesterId: EntityId;
  hallId: EntityId;
  examType: ExamType;
  examDate: string;
  startTime: string;
  endTime: string;
}

/** Fee_Structure is semester-based. There is intentionally no Academic_Year field here. */
export interface FeeStructure {
  feeStructureId: EntityId;
  semesterId: EntityId;
  deptId: EntityId;
  level: number;
  amount: string;
  currency: string;
  financialDeadline?: string | null;
  isActive: boolean;
}

export interface StudentInvoice {
  invoiceId: EntityId;
  studentId: EntityId;
  feeStructureId: EntityId;
  releasedByAdminId?: EntityId | null;
  registeredHours: string;
  totalAmount: string;
  isFinancialHold: boolean;
  isDeleted: boolean;
  createdAt: string;
}

export interface StudentRequest {
  requestId: EntityId;
  studentId: EntityId;
  courseId?: EntityId | null;
  requestTypeId: EntityId;
  reviewedByInstructorId?: EntityId | null;
  reviewedByAdminId?: EntityId | null;
  attachmentUrl?: string | null;
}

export interface NotificationRecipient {
  notificationRecipientId: EntityId;
  notificationId: EntityId;
  studentId?: EntityId | null;
  instructorId?: EntityId | null;
  adminId?: EntityId | null;
  isRead: boolean;
  readAt?: string | null;
}
