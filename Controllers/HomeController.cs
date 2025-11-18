using Microsoft.AspNetCore.Mvc;
using VideoUploadApp.Models;

namespace VideoUploadApp.Controllers
{
    public class HomeController : Controller
    {
        private readonly IWebHostEnvironment _environment;
        private readonly ILogger<HomeController> _logger;

        public HomeController(IWebHostEnvironment environment, ILogger<HomeController> logger)
        {
            _environment = environment;
            _logger = logger;
        }

        public IActionResult Index()
        {
            var videos = GetVideoList();
            return View(videos);
        }

        public IActionResult Upload()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> Upload(List<IFormFile> files)
        {
            // This will redirect to the API, but we'll handle it here for MVC flow
            try
            {
                var mediaPath = Path.Combine(_environment.WebRootPath, "media");
                if (!Directory.Exists(mediaPath))
                {
                    Directory.CreateDirectory(mediaPath);
                }

                var uploadResult = new UploadResult();

                foreach (var file in files ?? new List<IFormFile>())
                {
                    if (file.Length == 0) continue;

                    if (file.Length > 200 * 1024 * 1024)
                    {
                        uploadResult.Errors.Add($"File {file.FileName} exceeds 200MB limit.");
                        continue;
                    }

                    var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
                    if (extension != ".mp4")
                    {
                        uploadResult.Errors.Add($"File {file.FileName} must be an MP4 file.");
                        continue;
                    }

                    var fileName = file.FileName;
                    var filePath = Path.Combine(mediaPath, fileName);

                    using (var stream = new FileStream(filePath, FileMode.Create))
                    {
                        await file.CopyToAsync(stream);
                    }

                    uploadResult.UploadedFiles.Add(fileName);
                }

                uploadResult.Success = uploadResult.UploadedFiles.Any();

                if (uploadResult.Success)
                {
                    TempData["SuccessMessage"] = $"Successfully uploaded {uploadResult.UploadedFiles.Count} file(s).";
                    return RedirectToAction("Index");
                }
                else
                {
                    TempData["ErrorMessage"] = string.Join("; ", uploadResult.Errors);
                    return View();
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error uploading files");
                TempData["ErrorMessage"] = "An error occurred during upload.";
                return View();
            }
        }

        private List<VideoModel> GetVideoList()
        {
            var videos = new List<VideoModel>();
            var mediaPath = Path.Combine(_environment.WebRootPath, "media");

            if (Directory.Exists(mediaPath))
            {
                var files = Directory.GetFiles(mediaPath, "*.mp4");
                foreach (var file in files)
                {
                    var fileInfo = new FileInfo(file);
                    videos.Add(new VideoModel
                    {
                        FileName = fileInfo.Name,
                        FilePath = $"/media/{fileInfo.Name}",
                        FileSize = fileInfo.Length,
                        UploadDate = fileInfo.CreationTime,
                        DisplayName = Path.GetFileNameWithoutExtension(fileInfo.Name)
                    });
                }
            }

            return videos.OrderByDescending(v => v.UploadDate).ToList();
        }
    }
}