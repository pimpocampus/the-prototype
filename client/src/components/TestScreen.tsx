import React, { useState } from "react";
import { World } from "../types";
import { Theme } from "../theme";

type Props = {
  world: World;
  theme: Theme;
};

type CheckResult = { label: string; pass: boolean };

const TestScreen: React.FC<Props> = ({ world, theme }) => {
  const [results, setResults] = useState<CheckResult[]>([]);

  const runTests = () => {
    const checks: CheckResult[] = [];

    const flat = world.grid.flat();
    const hasPlayer = flat.some((t) => t.type === "player");
    checks.push({ label: "Has a player tile", pass: hasPlayer });

    const hasEnemy = flat.some((t) => t.type === "enemy");
    checks.push({ label: "Has at least one enemy", pass: hasEnemy });

    const hasCoin = flat.some((t) => t.type === "coin");
    checks.push({ label: "Has at least one coin", pass: hasCoin });

    const filledCount = flat.filter((t) => t.type !== null).length;
    checks.push({
      label: "At least 5 tiles placed",
      pass: filledCount >= 5
    });

    setResults(checks);
  };

  return (
    <div>
      <div style={{ marginBottom: 8, fontSize: "0.85rem" }}>
        🧪 Snow says: "Let me check your world!"
      </div>
      <button
        onClick={runTests}
        style={{
          padding: "8px 16px",
          borderRadius: 6,
          border: "none",
          backgroundColor: theme.buttonColor,
          color: "#fff",
          cursor: "pointer",
          marginBottom: 12
        }}
      >
        RUN TESTS
      </button>
      {results.length > 0 && (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {results.map((r, i) => (
            <li key={i} style={{ marginBottom: 4, fontSize: "0.85rem" }}>
              {r.pass ? "✅" : "❌"} {r.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TestScreen;
