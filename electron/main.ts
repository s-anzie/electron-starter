import { app, BrowserWindow } from "electron";
import path from "path";
import serve from "electron-serve";
import { ipcMain } from 'electron';

const isProd = process.env.NODE_ENV === "production";

const loadURL = isProd ? serve({ directory: path.join(__dirname, "..", "out") }) : undefined;

let mainWindow: BrowserWindow;
let splashWindow: BrowserWindow;

const createWindow = async () => {
  // Crée la fenêtre de démarrage
  splashWindow = new BrowserWindow({
    width: 400,
    height: 300,
    frame: false,
    alwaysOnTop: true,
    transparent: true,
    resizable: false,
    center: true,
    show: false, // Important: ne pas afficher immédiatement
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
  });
  
  // Affiche le splash une fois qu'il est prêt
  splashWindow.once('ready-to-show', () => {
    splashWindow.show();
  });
  
  // Charge la page splash
  await splashWindow.loadFile(path.join(__dirname, "splash.html"));

  // Crée la fenêtre principale de l'application - CACHÉE
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    frame: false,
    show: false, // CRITIQUE: La fenêtre principale doit rester cachée !
    center: true,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  if (isProd && loadURL) {
    await loadURL(mainWindow);
    mainWindow.webContents.on("did-fail-load", (_, errorCode, errorDescription) => {
      console.error("Failed to load:", errorCode, errorDescription);
    });
    mainWindow.webContents.on("console-message", (_, __, message) => {
      console.log("Electron Console:", message);
    });
  } else {
    await mainWindow.loadURL("http://localhost:3000");
    mainWindow.webContents.openDevTools();
  }

  // Fonction pour gérer la transition splash -> main
  const showMainWindow = () => {
    console.log("Début de la transition splash -> main");
    
    if (splashWindow && !splashWindow.isDestroyed()) {
      console.log("Fermeture du splash...");
      
      // Écoute la fermeture complète du splash
      splashWindow.once('closed', () => {
        console.log("Splash fermé, affichage de la main window");
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.show();
          // Passe en fullscreen après l'affichage
          setTimeout(() => {
            mainWindow.setFullScreen(true);
          }, 300); // Petit délai pour une transition fluide
        }
      });
      
      // Ferme le splash
      splashWindow.close();
    } else {
      console.log("Pas de splash, affichage direct de la main window");
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.show();
        setTimeout(() => {
          mainWindow.setFullScreen(true);
        }, 300);
      }
    }
  };

  // Attendre que la fenêtre principale soit prête
  mainWindow.once("ready-to-show", () => {
    console.log("Main window prête, attente de 3 secondes...");
    setTimeout(showMainWindow, 3000);
  });

  // Backup de sécurité
  setTimeout(() => {
    console.log("Backup timeout - forçage de la transition");
    showMainWindow();
  }, 5000);
};

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

ipcMain.on('log', (_, message) => {
  console.log('[Renderer LOG]:', message);
});

// minimiser
ipcMain.on("window:minimize", () => {
  mainWindow.minimize();
});

// maximiser/restaurer
ipcMain.on("window:maximize", () => {
  if (mainWindow.isMaximized()) {
    mainWindow.unmaximize();
  } else {
    mainWindow.maximize();
  }
});

// fermer
ipcMain.on("window:close", () => {
  mainWindow.close();
});