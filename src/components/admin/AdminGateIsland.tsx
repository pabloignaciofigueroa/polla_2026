import { FormEvent, useEffect, useState } from "react";
import AdminPanelIsland from "./AdminPanelIsland";

const ADMIN_PASSWORD_HASH = "497b6b4803158e4fa640e159d83d02f2140a40d2aad4ea419f72861d7e9ba96a";
const SESSION_KEY = "polla-secplan-admin-unlocked-v1";

async function sha256Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(hashBuffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export default function AdminGateIsland() {
  const [ready, setReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    setUnlocked(sessionStorage.getItem(SESSION_KEY) === "true");
    setReady(true);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsChecking(true);

    try {
      const candidateHash = await sha256Hex(password.trim());

      if (candidateHash !== ADMIN_PASSWORD_HASH) {
        setError("Contraseña incorrecta");
        return;
      }

      sessionStorage.setItem(SESSION_KEY, "true");
      setPassword("");
      setUnlocked(true);
    } catch {
      setError("No se pudo validar el acceso en este navegador");
    } finally {
      setIsChecking(false);
    }
  }

  function lockAdmin() {
    sessionStorage.removeItem(SESSION_KEY);
    setUnlocked(false);
  }

  if (!ready) {
    return null;
  }

  if (unlocked) {
    return (
      <div className="admin-unlocked">
        <div className="admin-unlocked__bar">
          <span>sesión admin activa</span>
          <button type="button" className="admin-btn" onClick={lockAdmin}>
            Bloquear
          </button>
        </div>
        <AdminPanelIsland />
      </div>
    );
  }

  return (
    <form className="admin-gate" onSubmit={handleSubmit}>
      <div>
        <p className="admin-gate__eyebrow">acceso restringido</p>
        <h2 className="admin-gate__title">Panel admin</h2>
      </div>

      <label className="admin-gate__field">
        <span>Contraseña</span>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.currentTarget.value)}
          autoComplete="current-password"
          autoFocus
        />
      </label>

      {error && <p className="admin-gate__error">{error}</p>}

      <button type="submit" className="admin-gate__submit" disabled={isChecking || password.length === 0}>
        {isChecking ? "Validando..." : "Desbloquear"}
      </button>
    </form>
  );
}
