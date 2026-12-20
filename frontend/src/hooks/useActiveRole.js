import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { roleFromPath } from '@/layouts/roleConfig';

const KEY = 'spot.activeRole';

const read = () => {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
};
const write = (role) => {
  try {
    sessionStorage.setItem(KEY, role);
  } catch {
    /* storage unavailable: ignore */
  }
};

/**
 * Returns 'citizen' | 'admin' | 'crew'.
 * - /citizen/*, /admin/*, /crew/* decide the role from the URL.
 * - Shared pages (/profile, /notifications) reuse the last role that was seen.
 * Temporary: replace with AuthContext (user.role) when the real login is connected.
 */
export default function useActiveRole() {
  const { pathname } = useLocation();
  const fromPath = roleFromPath(pathname);

  useEffect(() => {
    if (fromPath) write(fromPath);
  }, [fromPath]);

  return fromPath || read() || 'citizen';
}