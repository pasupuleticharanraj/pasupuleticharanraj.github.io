import { useEffect, useState } from 'react';
import { profile } from '../data/content';

type ResumeState = 'checking' | 'available' | 'missing';

let cachedCheck: Promise<ResumeState> | null = null;

async function checkResume(): Promise<ResumeState> {
  if (!cachedCheck) {
    cachedCheck = fetch(profile.resumePath, { method: 'GET', cache: 'no-store' })
      .then((response) => {
        const type = response.headers.get('content-type') ?? '';
        return response.ok && type.toLowerCase().includes('pdf') ? 'available' : 'missing';
      })
      .catch(() => 'missing' as ResumeState);
  }

  return cachedCheck;
}

/** Checks the public PDF path so the site never offers a broken download. */
export function useResumeState() {
  const [state, setState] = useState<ResumeState>('checking');

  useEffect(() => {
    let active = true;

    checkResume().then((result) => {
      if (active) {
        setState(result);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return state;
}
