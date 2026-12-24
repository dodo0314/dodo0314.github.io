import { useEffect, useState } from 'react';
import { OutputFile } from '../core/export';
import { releaseFiles } from '../services/platform';

/** Files a screen is offering. They are released when replaced, or when the screen closes. */
export function createHeldFiles(release: (files: OutputFile[]) => void) {
  let files: OutputFile[] = [];
  let open = true;
  return {
    keep(added: OutputFile[]) { if (open) files.push(...added); else release(added); },
    clear() { release(files); files = []; },
    setOpen(value: boolean) { open = value; if (!open) this.clear(); },
  };
}
export function useHeldFiles() {
  const [held] = useState(() => createHeldFiles(releaseFiles));
  useEffect(() => { held.setOpen(true); return () => held.setOpen(false); }, [held]);
  return held;
}
