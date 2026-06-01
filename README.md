# 🎵 iDroid Music Player

A sleek, desktop music player built with **Electron**, **React**, and **TypeScript**. Featuring analog button controls (sliders), iPod-inspired design, and full MP3 playback capabilities.

## ✨ Features

- 🎚️ **Analog Button Controls** - Volume and progress sliders
- 🎨 **Modern UI** - Stylish gradient design inspired by iPod
- ▶️ **Full Playback Controls** - Play, pause, stop, next, previous
- 📋 **Playlist Management** - Load and organize multiple songs
- 📊 **Real-time Display** - Current time, duration, and song info
- 🎧 **Cross-platform** - Works on Windows, macOS, and Linux

## 🛠️ Tech Stack

- **Electron** - Desktop app framework
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool
- **CSS3** - Beautiful styling with gradients and animations

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/alfonsoponcho1208-prog/iDroid-music-player.git
cd iDroid-music-player
```

2. Install dependencies:
```bash
npm install
```

3. Install additional dependencies:
```bash
npm install --save-dev @vitejs/plugin-react @types/react @types/react-dom
```

## 🚀 Usage

### Development Mode
Run the app in development with hot reload:
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Start Production Build
```bash
npm start
```

## 🎮 Controls

| Control | Function |
|---------|----------|
| **▶ Play/Pause** | Toggle playback |
| **◄◄ Previous** | Skip to previous song |
| **►► Next** | Skip to next song |
| **⏹ Stop** | Stop playback and reset |
| **VOL Slider** | Adjust volume (0-100%) |
| **POS Slider** | Seek through song |
| **📁 Load Music** | Add MP3 files to playlist |
| **Playlist** | Click song to play |

## 📁 Project Structure

```
iDroid-music-player/
├── src/
│   ├── main.ts              # Electron main process
│   ├── preload.ts           # Electron preload script
│   └── renderer/
│       ├── main.tsx         # React entry point
│       ├── App.tsx          # App component
│       ├── components/
│       │   └── MusicPlayer.tsx    # Main player component
│       ├── styles/
│       │   ├── index.css    # Global styles
│       │   ├── App.css      # App styles
│       │   └── MusicPlayer.css    # Player styles
│       └── index.html       # HTML template
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript config
├── vite.config.ts           # Vite config
└── README.md               # This file
```

## 🎵 Supported Formats

- MP3
- WAV
- OGG
- M4A
- FLAC
- AAC

## 🔧 Configuration

### Window Size
Edit `src/main.ts`:
```typescript
mainWindow = new BrowserWindow({
  width: 600,  // Change width
  height: 700, // Change height
  // ...
})
```

## 📝 Notes

- The app uses the Web Audio API for audio playback
- Supported audio formats depend on your browser's capabilities
- Files are loaded locally (no streaming)

## 🐛 Troubleshooting

### Dev server not connecting
Make sure port 5173 is not in use, or modify `vite.config.ts`

### Audio not playing
Check browser console (F12) for errors and ensure MP3 files are valid

### Build fails
Try clearing node_modules and reinstalling:
```bash
rm -rf node_modules
npm install
npm run build
```

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes

## 👨‍💻 Author

**alfonsoponcho1208-prog**

---

**Enjoy your music! 🎧🎵**
