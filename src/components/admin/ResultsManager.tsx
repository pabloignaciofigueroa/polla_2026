export default function ResultsManager() {
  return (
    <div className="admin-panel">
      <div className="admin-panel__heading">resultados</div>
      <div className="admin-row"><span className="admin-row__key">partidos cargados</span><span>0 / 72</span></div>
      <div className="admin-row"><span className="admin-row__key">última actualización</span><span>—</span></div>
      <button className="admin-btn">Cargar resultados manuales</button>
    </div>
  );
}
