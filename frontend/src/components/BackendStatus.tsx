import { useEffect, useState } from "react";
import { fetchDbHealth, fetchHealth } from "../api/client";

type Status = "checking" | "up" | "down" | "db-down";

export function BackendStatus() {
  const [status, setStatus] = useState<Status>("checking");
  const [detail, setDetail] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    async function check() {
      setStatus("checking");
      const h = await fetchHealth();
      if (cancelled) return;
      if (!h.ok || !h.data) {
        setStatus("down");
        setDetail(h.error ?? "Backend unreachable");
        return;
      }
      const db = await fetchDbHealth();
      if (cancelled) return;
      if (!db.ok) {
        setStatus("db-down");
        setDetail(db.error ?? "MySQL not reachable");
        return;
      }
      setStatus("up");
      setDetail("API and database OK");
    }

    void check();
    const id = window.setInterval(() => void check(), 15000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  const label =
    status === "checking"
      ? "Checking backend…"
      : status === "up"
        ? "Backend online"
        : status === "db-down"
          ? "API up — database issue"
          : "Backend offline";

  const dotClass =
    status === "checking"
      ? "status-dot status-dot--pending"
      : status === "up"
        ? "status-dot status-dot--ok"
        : "status-dot status-dot--bad";

  return (
    <div className="backend-status" title={detail}>
      <span className={dotClass} aria-hidden />
      <span className="backend-status__text">{label}</span>
    </div>
  );
}
