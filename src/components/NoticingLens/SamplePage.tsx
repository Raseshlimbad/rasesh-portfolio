import type { FaultId } from '@/data/faults';
import type { ReactNode } from 'react';
import styles from './SamplePage.module.css';

const regions: readonly FaultId[] = ['title', 'robots', 'heading', 'image', 'link'];

/** The sample page's layout, shared by what visitors see and what the lens shows. */
export function SamplePage({ render }: { render: (id: FaultId) => ReactNode }) {
  return (
    <div className={styles.page}>
      {regions.map((id) => (
        <div key={id} className={styles[id]}>
          {render(id)}
        </div>
      ))}
    </div>
  );
}
