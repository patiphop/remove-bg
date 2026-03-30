# Background Remover

A modern React application that removes image backgrounds entirely in the browser. No server upload required - 100% private and secure.

![Background Remover](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Vite](https://img.shields.io/badge/Vite-8-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## ✨ Features

- 🖼️ **Background Removal** - Remove backgrounds from any image instantly
- 🔒 **100% Private** - All processing happens in your browser, no server uploads
- ⚡ **Fast Processing** - GPU acceleration when available
- 📦 **Works Offline** - After initial model download, works without internet
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🎨 **Modern UI** - Built with Tailwind CSS
- 💾 **Multiple Formats** - Supports JPEG, PNG, WebP, GIF (max 10MB)

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) with [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Background Removal**: [@imgly/background-removal](https://github.com/imgly/background-removal-js)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Build Tool**: [Vite](https://vitejs.dev/)

## 📖 How It Works

1. **Upload Image**: Drag & drop or click to select an image
2. **First Use**: The app downloads an AI model (~40MB) - one-time only
3. **Processing**: Background is removed locally in your browser
4. **Download**: Save the result as a PNG with transparent background

## 🎯 Usage

1. Open the application in your browser
2. Upload an image (JPEG, PNG, WebP, or GIF)
3. Click "Remove Background"
4. Wait for processing (first time takes longer due to model download)
5. Download your image with the background removed!

## 🔧 Configuration

The app uses these default settings:

```typescript
{
  device: 'gpu',      // Falls back to 'cpu' if WebGPU unavailable
  model: 'isnet_fp16', // Balanced quality/performance
  output: {
    format: 'image/png',
    quality: 0.8,
    type: 'foreground'
  }
}
```

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 15+

Requires:
- WebAssembly support
- Modern JavaScript (ES6+)

## 📂 Project Structure

```
remove-bg/
├── src/
│   ├── components/       # React components
│   │   ├── ErrorMessage.tsx
│   │   ├── ImageUploader.tsx
│   │   ├── ImagePreview.tsx
│   │   ├── ProcessedDisplay.tsx
│   │   └── ProgressBar.tsx
│   ├── utils/           # Utility functions
│   │   └── imageUtils.ts
│   ├── App.tsx          # Main application
│   ├── main.tsx         # Entry point
│   └── index.css        # Tailwind CSS
├── public/              # Static assets
├── index.html
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
├── postcss.config.js    # PostCSS configuration
└── package.json
```

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Background removal powered by [IMGly](https://imgly.com/)
- Built with [React](https://react.dev/) and [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## 📧 Support

If you encounter any issues or have questions, please [open an issue](https://github.com/patiphop/remove-bg/issues) on GitHub.

---

Made with ❤️ using [Claude Code](https://claude.com/claude-code)
