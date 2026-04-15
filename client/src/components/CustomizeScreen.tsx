import React from "react";
import { Theme } from "../theme";

type Props = {
  theme: Theme;
  setTheme: (t: Theme) => void;
};

const fields: { key: keyof Theme; label: string }[] = [
  { key: "playerColor", label: "Player Color" },
  { key: "enemyColor", label: "Enemy Color" },
  { key: "gridColor", label: "Grid Color" },
  { key: "buttonColor", label: "Button Color" },
  { key: "textColor", label: "Text Color" },
  { key: "backgroundColor", label: "Background Color" }
];

const CustomizeScreen: React.FC<Props> = ({ theme, setTheme }) => {
  return (
    <div>
      <div style={{ marginBottom: 8, fontSize: "0.85rem" }}>
        🎨 Customize your theme
      </div>
      {fields.map(({ key, label }) => (
        <div
          key={key}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 8
          }}
        >
          <label style={{ minWidth: 140, fontSize: "0.8rem" }}>{label}</label>
          <input
            type="color"
            value={theme[key]}
            onChange={(e) => setTheme({ ...theme, [key]: e.target.value })}
            style={{ border: "none", cursor: "pointer" }}
          />
          <span style={{ fontSize: "0.75rem", opacity: 0.6 }}>
            {theme[key]}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CustomizeScreen;
