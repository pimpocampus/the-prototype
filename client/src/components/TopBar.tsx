import React from "react";

type Props = {
  brand: {
    appName: string;
    owner: string;
    colors: { primary: string; dark: string; accent: string };
  };
  screen: "build" | "play" | "test" | "customize";
  onChangeScreen: (s: Props["screen"]) => void;
};

const TopBar: React.FC<Props> = ({ brand, screen, onChangeScreen }) => {
  const btn = (id: Props["screen"], label: string) => (
    <button
      key={id}
      onClick={() => onChangeScreen(id)}
      style={{
        marginRight: 8,
        padding: "6px 12px",
        borderRadius: 999,
        border: "none",
        cursor: "pointer",
        backgroundColor: screen === id ? brand.colors.primary : brand.colors.dark,
        color: "#FFFFFF",
        fontSize: "0.8rem"
      }}
    >
      {label}
    </button>
  );

  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        padding: "8px 12px",
        backgroundColor: brand.colors.dark,
        color: "#FFFFFF",
        justifyContent: "space-between"
      }}
    >
      <div>
        <div style={{ fontWeight: 700 }}>{brand.appName}</div>
        <div style={{ fontSize: "0.7rem", opacity: 0.7 }}>by {brand.owner}</div>
      </div>
      <div>
        {btn("build", "BUILD")}
        {btn("play", "PLAY")}
        {btn("test", "TEST")}
        {btn("customize", "EDIT")}
      </div>
    </header>
  );
};

export default TopBar;
