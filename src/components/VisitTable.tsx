'use client';

import { formatBytes, formatTime, useVisit, type Visit } from '@/hooks/use-visit';
import styles from './VisitTable.module.css';

const NO_DATA = 'No data';

const measures: readonly { name: string; limit: string; read: (visit: Visit) => string }[] = [
  {
    name: 'First page appears',
    limit: '2.5 s or less',
    read: ({ lcp }) => (lcp === null ? NO_DATA : formatTime(lcp)),
  },
  {
    name: 'Slowest response to a tap',
    limit: '200 ms or less',
    read: ({ slowestInteraction }) =>
      slowestInteraction === null ? 'Tap here' : formatTime(slowestInteraction),
  },
  {
    name: 'Layout movement',
    limit: '0.1 or less',
    read: ({ cls }) => (cls === null ? NO_DATA : cls.toFixed(2)),
  },
  { name: 'Downloaded so far', limit: '300 KB for one page', read: ({ bytes }) => formatBytes(bytes) },
  { name: 'Files so far', limit: 'None set', read: ({ files }) => String(files) },
];

export function VisitTable() {
  const visit = useVisit();
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th scope="col">What</th>
          <th scope="col">Limit</th>
          <th scope="col">You</th>
        </tr>
      </thead>
      <tbody>
        {measures.map(({ name, limit, read }) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            <td>{limit}</td>
            <td className={styles.value}>{visit ? read(visit) : <noscript>Needs JavaScript</noscript>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
