# Video Upload Web Application

A responsive ASP.NET Core web application for uploading and playing MP4 videos with a modern, beautiful interface.

## Features

### Video Upload & Playback
- **ASP.NET Core Web API** for video uploads (200MB max, MP4 only)
- **Multiple file upload** with drag & drop interface
- **Responsive video catalog** with modal player
- **Single video playback** - only one video at a time
- **Static file serving** for optimal performance

### Technical Stack
- **ASP.NET Core MVC** (.NET 8.0)
- **TypeScript** compiled to JavaScript
- **Responsive CSS** (400px - 1400px width support)
- **Modern UI** with gradient theme

## Quick Start

```bash
# Clone the repository
git clone https://github.com/Sundarmariadhas/video_upload.git
cd video_upload

# Build and run
dotnet build
dotnet run

# Open browser to https://localhost:7099
```

## Project Structure

```
VideoUploadApp/
├── Controllers/        # MVC & API controllers
├── Views/             # Razor views
├── Models/            # Data models
├── TypeScript/        # TypeScript source
├── wwwroot/          # Static files (CSS, JS, media)
└── Program.cs        # App configuration
```

## Usage

1. **Upload**: Click "Upload Videos" → drag/drop MP4 files → submit
2. **Play**: Click any video card → modal player opens
3. **Navigate**: ESC key or X button to close player

---

**Built with ASP.NET Core 8.0 and modern web technologies**