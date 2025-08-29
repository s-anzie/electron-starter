// src/types/electron.d.ts

export {};
type Channels = 'log' | 'save' | 'error';

interface ElectronAPI {
    sendMessage: (channel: Channels, message: string) => void;
    onMessage: (channel: string, callback: (event: any, ...args: any[]) => void) => void
    invokeCommand: (channel: string, data: any) => Promise<any>
    windowControls: {
      minimize: () => void;
      maximize: () => void;
      close: () => void;
    };
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
