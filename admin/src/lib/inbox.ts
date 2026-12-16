import { supabase } from './supabase';

// Form-submission inbox data access (migration 0012).
// contact_messages: name/email/subject/message — note this table has NO
// status column (only admission_applications does), so contact rows are
// read-only here. RLS: admins (public.is_admin()) may SELECT/UPDATE both.

export type SubmissionStatus = 'new' | 'reviewed' | 'accepted' | 'rejected';

export const SUBMISSION_STATUSES: SubmissionStatus[] = [
  'new',
  'reviewed',
  'accepted',
  'rejected',
];

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  locale: string;
  created_at: string;
}

export interface AdmissionApplication {
  id: string;
  student_name: string;
  age: string;
  grade: string;
  parent_name: string;
  email: string;
  phone: string;
  locale: string;
  status: SubmissionStatus;
  created_at: string;
}

export async function fetchContactMessages(): Promise<ContactMessage[]> {
  const { data, error } = await supabase
    .from('contact_messages')
    .select('id, name, email, subject, message, locale, created_at')
    .order('created_at', { ascending: false });
  if (error) throw new Error(`Could not load contact messages: ${error.message}`);
  return (data ?? []) as ContactMessage[];
}

export async function fetchAdmissionApplications(): Promise<AdmissionApplication[]> {
  const { data, error } = await supabase
    .from('admission_applications')
    .select('id, student_name, age, grade, parent_name, email, phone, locale, status, created_at')
    .order('created_at', { ascending: false });
  if (error) throw new Error(`Could not load admission applications: ${error.message}`);
  return (data ?? []) as AdmissionApplication[];
}

export async function updateAdmissionStatus(
  id: string,
  status: SubmissionStatus,
): Promise<void> {
  const { error } = await supabase
    .from('admission_applications')
    .update({ status })
    .eq('id', id);
  if (error) throw new Error(`Could not update status: ${error.message}`);
}

/**
 * Unread count for the sidebar badge: admissions still 'new'.
 * (contact_messages has no status column, so it cannot contribute.)
 */
export async function fetchNewSubmissionsCount(): Promise<number> {
  const { count, error } = await supabase
    .from('admission_applications')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'new');
  if (error) throw new Error(`Could not load unread count: ${error.message}`);
  return count ?? 0;
}
