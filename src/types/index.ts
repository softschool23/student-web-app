export interface SchoolBasicInfo {
  _id: string;
  name: string;
  shortName: string;
  logo: string;
  products: string[];
  plan: Record<string, unknown>;
}

export interface StudentPortalSchool {
  _id: string;
  name: string;
  shortName: string;
  plan_id: string;
  state: string;
  country: string;
  localGovernment: string;
  contact: string;
  address: string;
  logo: string;
  motto: string;
  orgType: StudentOrganisationType;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface HolidayItem {
  _id: string;
  name: string;
  startDate: string;
  endDate: string;
  organisationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginCredentials {
  studentId: string;
  password: string;
}

export interface LoginPayload {
  identifier: string;
  password: string;
  refreshTokenExpiry: string;
  organisationId: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthenticatedUser {
  _id: string;
  firstName: string;
  lastName: string;
  middleName: string;
  username: string;
  address: string;
  gender: string;
  organisationId: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  roles: unknown[];
}

export interface LoginResponse extends AuthTokens {
  user: AuthenticatedUser;
}

export type RefreshTokenResponse = AuthTokens;

export interface StudentClass {
  _id: string;
  name: string;
  sectionId: string;
  categoryId: string;
  organisationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudentSection {
  _id: string;
  name: string;
  assessmentStructureId: string;
  gradingScaleId: string;
  attendanceConfigId: string;
  reportConfigId: string;
  organisationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface EnrollmentTerm {
  _id: string;
  name: string;
  organisationId: string;
  startDate: string;
  endDate: string;
  holidays: string[];
  nextTermBegins: string;
  createdAt: string;
  updatedAt: string;
}

export enum StudentOrganisationType {
  K12 = "k12",
  College = "college",
}

interface StudentProfileBase {
  _id: string;
  organisationId: string;
  firstName: string;
  middleName: string;
  lastName: string;
  gender: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface K12StudentGuardian {
  email: string;
}

export interface K12StudentProfile extends StudentProfileBase {
  org_type: StudentOrganisationType.K12;
  dob: string;
  address: string;
  enrollmentTermId: string;
  enrollmentClassId: string;
  enrollmentSectionId: string;
  currentClassId: string;
  currentSectionId: string;
  medicalInfo: string;
  studentNumber: string;
  parentOrGuardianInfo?: K12StudentGuardian;
  class?: StudentClass;
  section?: StudentSection;
  enrollmentTerm?: EnrollmentTerm;
}

export interface CollegeStudentGuardian {
  fullName: string;
  relationship: string;
  email: string;
  phoneNumber: string;
}

export interface CollegeFaculty {
  _id: string;
  organisationId: string;
  name: string;
  shortCode: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface CollegeDepartment {
  _id: string;
  organisationId: string;
  facultyId: string;
  name: string;
  shortCode: string;
  hasPrograms: boolean;
  gradingScaleId: string;
  assessmentStructureId: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface CollegeCurrentLevel {
  _id: string;
  organisationId: string;
  departmentId: string;
  name: string;
  shortCode?: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface CollegeProgram {
  _id: string;
  name: string;
  shortCode: string;
}

export interface CollegeStudentProfile extends StudentProfileBase {
  org_type: StudentOrganisationType.College;
  userId: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  contactAddress: string;
  admissionDate: string;
  admissionYear: number;
  admissionMode: string;
  registrationNumber: string;
  facultyId: string;
  departmentId: string;
  programId?: string;
  currentLevelId: string;
  guardian: CollegeStudentGuardian;
  knownHealthStatus: string;
  photo: string;
  faculty?: CollegeFaculty;
  department?: CollegeDepartment;
  program?: CollegeProgram;
  currentLevel?: CollegeCurrentLevel;
}

export interface UploadPictureParams {
  file: File;
  organisationShortName: string;
  productName?: string;
  type?: string;
}

export type StudentProfile = K12StudentProfile | CollegeStudentProfile;

export interface UpdateCollegeStudentProfilePayload {
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: "male" | "female";
  contactAddress: string;
  guardian: CollegeStudentGuardian;
  knownHealthStatus: string;
  photo: string;
}

export interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}

export enum CourseClassification {
  Core = "core",
  Elective = "elective",
}

export enum CourseEnrollmentMode {
  AutoAdd = "auto_add",
  StudentApplication = "student_application",
}

export interface CollegeCourse {
  _id: string;
  organisationId: string;
  code: string;
  title: string;
  creditUnit: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface AvailableCourseItem {
  course: CollegeCourse;
  classification: CourseClassification;
  enrollmentMode: CourseEnrollmentMode;
  required: boolean;
  selected: boolean;
}

export interface CourseRegistrationControl {
  enabled: boolean;
  source: string;
}

export interface RegisteredCourse {
  allocationId: string;
  courseId: string;
  code: string;
  title: string;
  creditUnit: number;
  classification: CourseClassification;
  _id: string;
  id: string;
}

export interface CourseRegistration {
  _id: string;
  id: string;
  organisationId: string;
  studentId: string;
  academicLevelId: string;
  sessionId: string;
  semesterId: string;
  status: string;
  totalCreditUnits: number;
  approvals: unknown[];
  courses: RegisteredCourse[];
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface AvailableCoursesResponse {
  studentId: string;
  academicLevelId: string;
  sessionId: string;
  semesterId: string;
  registrationControl: CourseRegistrationControl;
  canEdit: boolean;
  maxCreditUnits: number;
  registration: CourseRegistration | null;
  courses: AvailableCourseItem[];
}

export interface StudentCourseRegistrationResponse
  extends AvailableCoursesResponse {
  org_type: StudentOrganisationType.College;
}

export interface AvailableCoursesParams {
  organisationId: string;
  studentId: string;
  sessionId: string;
  semesterId: string;
}

export type CourseRegistrationPeriodParams = Omit<
  AvailableCoursesParams,
  "organisationId" | "studentId"
>;

export interface SaveCourseRegistrationDraftPayload
  extends AvailableCoursesParams {
  selectedCourseIds: string[];
}

export type SaveCourseRegistrationDraftInput = Omit<
  SaveCourseRegistrationDraftPayload,
  "organisationId" | "studentId"
>;

export interface SessionControlSession {
  _id: string;
  name: string;
  organisationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface SessionControlTerm {
  _id: string;
  name: string;
  organisationId: string;
  startDate: string;
  endDate: string;
  holidays: string[];
  nextTermBegins: string;
  createdAt: string;
  updatedAt: string;
}

export interface SessionControl {
  _id: string;
  organisationId: string;
  createdAt: string;
  updatedAt: string;
  currentSession: SessionControlSession;
  currentTerm: SessionControlTerm;
}

export interface SubjectTeacher {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber?: string;
}

export interface SubjectItem {
  id: string;
  name: string;
  code?: string;
  isCompulsory: boolean;
  teacher: SubjectTeacher | null;
}

export interface SubjectsResponse {
  student: {
    id: string;
    firstName: string;
    middleName: string;
    lastName: string;
    studentNumber: string;
  };
  class: {
    id: string;
    name: string;
  };
  section: {
    id: string;
    name: string;
  };
  subjects: SubjectItem[];
  totalSubjects: number;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  studentId: string;
  email: string;
  classId: string;
  profileImage?: string;
}

export interface Class {
  id: string;
  name: string;
  level: string;
  section?: string;
  classTeacher: Teacher;
}

export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  profileImage?: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  teacher: Teacher;
  classId: string;
}

export interface Holiday {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  description?: string;
}

export interface Assignment {
  id: string;
  title: string;
  courseName: string;
  courseCode: string;
  description: string;
  dateGiven: Date;
  submissionDate: Date;
  teacherId: string;
  fileUrl?: string;
  status: "pending" | "submitted" | "overdue";
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: Date;
  status: "present" | "absent" | "late" | "excused";
  remarks?: string;
}

export interface TermAttendance {
  term: string;
  session: string;
  totalDays: number;
  daysPresent: number;
  daysAbsent: number;
  daysLate: number;
  daysExcused: number;
  attendancePercentage: number;
  records: AttendanceRecord[];
}

export interface SubjectResult {
  subjectId: string;
  subjectName: string;
  subjectCode: string;
  firstCA: number;
  secondCA: number;
  exam: number;
  total: number;
  grade: string;
  remarks: string;
  teacherComment?: string;
}

export interface TermResult {
  id: string;
  studentId: string;
  term: "First Term" | "Second Term" | "Third Term";
  session: string; // e.g., "2023/2024"
  className: string;
  subjects: SubjectResult[];
  totalScore: number;
  averageScore: number;
  position: number;
  totalStudents: number;
  classTeacherComment?: string;
  principalComment?: string;
  nextTermBegins?: Date;
}

// ─── Result Preview (API) ─────────────────────────────────────────────────────

export interface ResultSubject {
  subjectId: string;
  subjectName: string;
  subjectCode?: string;
  firstCA: number;
  secondCA: number;
  exam: number;
  total: number;
  grade: string;
  remarks: string;
}

export interface ResultPreview {
  hasResult: boolean;
  termId: string;
  sessionId: string;
  student: {
    id: string;
    firstName: string;
    middleName: string;
    lastName: string;
    studentNumber: string;
  };
  class: {
    id: string;
    name: string;
  };
  section: {
    id: string;
    name: string;
  };
  summary?: {
    totalScore?: number | null;
    averageScore?: number | null;
    position?: number | null;
    totalStudents?: number | null;
    subjectsCount?: number | null;
  } | null;
  subjects: ResultSubject[];
  comments: {
    classTeacherComment: string | null;
    principalComment: string | null;
  };
  nextTermBegins: string | null;
}

export interface ResultDownloadResponse {
  success: boolean;
  pdfJobId: string;
  message: string;
  termId: string;
  sessionId: string;
}

export interface PdfJobStatus {
  jobId: string;
  status: "waiting" | "active" | "completed" | "failed";
  progress: number;
  createdAt: string;
  originalSize?: number;
  compressedSize?: number;
  compressionRatio?: number;
  processingStatus?: string;
  uploadStatus?: string;
  fileUrl?: string;
}

export interface InvoiceItem {
  code: string;
  title: string;
  amount: number;
}

export interface InvoiceSession {
  _id: string;
  name: string;
}

export interface InvoiceTerm {
  _id: string;
  name: string;
  startDate: string;
  endDate: string;
  nextTermBegins: string;
}

export interface InvoiceStudentRef {
  _id: string;
  firstName: string;
  middleName: string;
  lastName: string;
  currentClassId: string;
  currentSectionId: string;
  studentNumber: string;
  status: string;
}

export type InvoiceStatus = "PAID" | "UNPAID" | "PARTIALLY_PAID";

export interface Invoice {
  _id: string;
  organisationId: string;
  studentId: InvoiceStudentRef;
  sessionId: InvoiceSession;
  termId: InvoiceTerm;
  items: InvoiceItem[];
  totalAmount: number;
  minimumPartialPercentage: number;
  minimumPartialAmount: number;
  amountPaid: number;
  status: InvoiceStatus;
  active: boolean;
  transactionChargeBearer: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  outstandingAmount: number;
}

export interface InvoiceSummary {
  totalAmount: number;
  totalPaid: number;
  totalOutstanding: number;
}

export interface InvoicesResponse {
  student: {
    id: string;
    firstName: string;
    middleName: string;
    lastName: string;
    studentNumber: string;
  };
  filters: {
    sessionId: string | null;
    termId: string | null;
    status: string | null;
    classId: string | null;
  };
  invoices: Invoice[];
  totalInvoices: number;
  summary: InvoiceSummary;
}

export interface PaymentLinkResponse {
  reference: string;
  authorizationUrl: string;
  accessCode: string;
  amount: number;
}

export interface VerifyPaymentResponse {
  success: boolean;
  message: string;
}

// ─── Assignments ──────────────────────────────────────────────────────────────

export interface AssignmentItem {
  id: string;
  title: string;
  description: string;
  fileUrl: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  subject: { id: string; name: string };
  class: { id: string; name: string };
  session: { id: string; name: string };
  term: { id: string; name: string; startDate: string; endDate: string };
  teacher: { id: string | null; fullName: string };
}

export interface AssignmentsResponse {
  student: {
    id: string;
    firstName: string;
    middleName: string;
    lastName: string;
    studentNumber: string;
  };
  class: { id: string; name: string };
  section: { id: string; name: string };
  subjects: Array<{
    id: string;
    name: string;
    isCompulsory: boolean;
    code?: string;
  }>;
  assignments: AssignmentItem[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
}

export interface AssignmentParams {
  search?: string;
  subjectId?: string;
  termId?: string;
  sessionId?: string;
}
