import { monthName, months } from '@/data/results';

/** The same numbers in words and rows. */
export function MonthTable() {
  return (
    <details className="wrap numbers">
      <summary>See it as a table</summary>
      <table>
        <thead>
          <tr>
            <th scope="col">Time</th>
            <th scope="col">Times shown</th>
            <th scope="col">Clicks</th>
          </tr>
        </thead>
        <tbody>
          {months.map(({ shown, clicks }, index) => (
            <tr key={index}>
              <th scope="row">{monthName(index)}</th>
              <td>{shown.toLocaleString('en-IN')}</td>
              <td>{clicks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}
