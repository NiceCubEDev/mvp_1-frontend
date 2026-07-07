type AdminTableProps = {
  title: string;
  caption: string;
  columns: string[];
  rows: Array<Array<string | number>>;
};

export function AdminTable({ title, caption, columns, rows }: AdminTableProps) {
  return (
    <section className="admin-panel">
      <div className="section-heading compact">
        <p>{caption}</p>
        <h2>{title}</h2>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={`${title}-${index}`}>
                {row.map((cell, cellIndex) => (
                  <td key={`${title}-${index}-${cellIndex}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
