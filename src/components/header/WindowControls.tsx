// src/components/WindowControls.tsx
"use client";

import ControlButton from "./ControlButton";

export default function WindowControls() {
  return (
    <div className="w-fit flex gap-y-2 gap-x-3 p-2  text-white select-none drag-none">
      <ControlButton onClick={() => window.electronAPI.windowControls.minimize()}>—</ControlButton>
      <ControlButton onClick={() => window.electronAPI.windowControls.maximize()}>⬜</ControlButton>
      <ControlButton onClick={() => window.electronAPI.windowControls.close()}>✕</ControlButton>
    </div>
  );
}
