import type { EnrollStatus } from './api';

export const ENROLL_LABELS: Record<EnrollStatus, { label: string; tone: 'good' | 'bad' | 'neutral'; hint: string }> = {
  // PENDING covers both "no photo uploaded yet" and "uploaded, being indexed" (a few seconds),
  // so the label must not claim work is in progress. EnrollBadge shows a spinner only when busy.
  PENDING: { label: 'Awaiting photo', tone: 'neutral', hint: 'No indexed reference photo yet: upload one (indexing takes a few seconds)' },
  INDEXED: { label: 'Enrolled', tone: 'good', hint: 'Face indexed; the student can be recognised' },
  NO_FACE: { label: 'No face found', tone: 'bad', hint: 'No face was detected; re-take the photo' },
  MULTIPLE_FACES: { label: 'Multiple faces', tone: 'bad', hint: 'More than one face; re-take with only the student' },
  ERROR: { label: 'Error', tone: 'bad', hint: 'Indexing failed; re-take the photo' },
};

export function enrollHint(status: EnrollStatus): string {
  return ENROLL_LABELS[status]?.hint ?? '';
}
