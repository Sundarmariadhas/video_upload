# Video Upload Web Application

A responsive ASP.NET Core web application for uploading and playing MP4 videos with a modern, beautiful interface.

## Features

### Video Upload
- **Web API Controller**: ASP.NET Core Web API for handling video uploads (not minimal API)
- **Multiple File Upload**: Support for uploading one or more MP4 files simultaneously
- **File Size Limit**: 200MB maximum per file (enforced only for upload API)
- **File Type Validation**: Only MP4 files are accepted
- **File Overwrite**: Files with the same name are automatically overwritten
- **Error Handling**: Comprehensive error messages for invalid uploads

### Video Catalog & Playback
- **Responsive Grid**: Beautiful video catalog with thumbnail cards
- **Single Video Playback**: Only one video can play at a time
- **Modal Video Player**: Full-screen modal player with controls
- **Automatic Close**: Close previous video when selecting a new one
- **Keyboard Navigation**: ESC key to close player
- **Static File Serving**: Videos served as static resources via web server

### User Interface
- **Responsive Design**: Works perfectly from 400px to 1400px width
- **No Horizontal Scrolling**: Fully responsive within specified width range
- **Modern Theme**: Beautiful gradient theme with glass morphism effects
- **Drag & Drop Upload**: Intuitive drag-and-drop file upload interface
- **Progress Feedback**: Upload progress and success/error messages
- **Consistent Video Size**: Videos display in consistent dimensions regardless of source

### Technical Implementation
- **ASP.NET Core MVC**: Full MVC pattern with controllers and views
- **TypeScript**: Clean, typed JavaScript that compiles at build time
- **Static File Serving**: Media files served as static resources
- **Form Validation**: Client and server-side validation
- **Error Handling**: Comprehensive error handling and user feedback

## Project Structure

```
VideoUploadApp/
├── Controllers/
│   ├── HomeController.cs          # MVC controller for views
│   └── VideoUploadController.cs   # Web API controller for uploads
├── Models/
│   └── VideoModel.cs              # Data models
├── Views/
│   ├── Home/
│   │   ├── Index.cshtml           # Video catalog view
│   │   └── Upload.cshtml          # Upload form view
│   ├── Shared/
│   │   └── _Layout.cshtml         # Layout template
│   ├── _ViewImports.cshtml
│   └── _ViewStart.cshtml
├── TypeScript/
│   ├── site.ts                    # TypeScript source
│   └── tsconfig.json              # TypeScript configuration
├── wwwroot/
│   ├── css/
│   │   └── site.css               # Responsive styles
│   ├── js/
│   │   └── site.js                # Compiled JavaScript
│   └── media/                     # Uploaded videos directory
├── Program.cs                     # Application configuration
└── VideoUploadApp.csproj          # Project file
```

## Build & Run Instructions

### Prerequisites
- .NET 6.0 SDK or later
- Visual Studio 2022 (optional)
- TypeScript compiler (optional, for development)

### Running the Application

1. **Clone/Download** the project to your local machine

2. **Navigate** to the project directory:
   ```bash
   cd VideoUploadApp
   ```

3. **Build** the application:
   ```bash
   dotnet build
   ```

4. **Run** the application:
   ```bash
   dotnet run
   ```

5. **Open** your browser and navigate to:
   - HTTPS: `https://localhost:7099`
   - HTTP: `http://localhost:5228`

### Development Notes

#### TypeScript Compilation
- TypeScript files are in the `TypeScript/` folder
- JavaScript is automatically compiled to `wwwroot/js/` during Release builds
- For development, you can manually compile with: `tsc --project TypeScript`

#### File Upload Configuration
- Upload size limit: 200MB (configured in `Program.cs`)
- Only MP4 files accepted
- Files stored in `wwwroot/media/`
- Static file serving enabled for media files

#### Responsive Design
- Supports widths from 400px to 1400px
- No horizontal scrolling within this range
- Mobile-first responsive design
- Touch-friendly interface

## Usage

### Uploading Videos
1. Click "Upload Videos" from the main page
2. Drag and drop MP4 files or click to browse
3. Review selected files (invalid files are highlighted)
4. Click "Upload Videos" to submit
5. Automatically redirected to catalog upon success

### Playing Videos
1. From the catalog, click any video card
2. Video opens in full-screen modal player
3. Video controls available (play, pause, seek, volume)
4. Click 'X' or press ESC to close
5. Clicking another video automatically closes the current one

## API Endpoints

### Upload API
- **Endpoint**: `POST /api/VideoUpload/upload`
- **Content-Type**: `multipart/form-data`
- **Parameter**: `files` (multiple files supported)
- **Response**: JSON with upload results and errors

### MVC Routes
- **Home/Catalog**: `GET /` or `GET /Home/Index`
- **Upload Form**: `GET /Home/Upload`
- **Upload Submit**: `POST /Home/Upload`

## Technical Features

### Security & Validation
- File type validation (MP4 only)
- File size limits (200MB per file)
- Path sanitization
- Input validation

### Performance
- Static file caching
- Efficient file streaming
- Responsive image loading
- Minimal JavaScript footprint

### Browser Compatibility
- Modern browsers with HTML5 video support
- ES2017+ JavaScript features
- CSS Grid and Flexbox layouts
- Progressive enhancement

## Deployment Notes

### Production Deployment
- Videos are served as static files via the web server
- Configure appropriate file permissions for the media folder
- Consider CDN integration for large-scale deployments
- Enable gzip compression for static assets

### Configuration
- Upload limits configured in `Program.cs`
- Static file options in `Program.cs`
- TypeScript compilation in project file

---

## Author
Created for video upload and playback requirements with modern web technologies.