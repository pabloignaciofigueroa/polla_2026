import { PARTICIPANTS_MOCK } from "@data/secplan/participants";

export default function OtherPredictionsTable() {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="ranking-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Participante</th>
            <th>Alias</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {PARTICIPANTS_MOCK.map((p, i) => (
            <tr key={p.id}>
              <td>{i + 1}</td>
              <td>{p.name}</td>
              <td style={{ color: p.color }}>{p.alias}</td>
              <td style={{ fontFamily: "var(--font-mono)", fontSize: "var(--fs-xs)" }}>
                Esperando primer resultado
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
