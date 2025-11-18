using Microsoft.AspNetCore.Mvc;
using VideoUploadApp.Models;

namespace VideoUploadApp.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [RequestSizeLimit(200 * 1024 * 1024)] // 200MB limit for this controller only
    public class VideoUploadController : ControllerBase
    {
        private readonly IWebHostEnvironment _environment;
        private readonly ILogger<VideoUploadController> _logger;
        private const long MaxFileSize = 200 * 1024 * 1024; // 200MB

        public VideoUploadController(IWebHostEnvironment environment, ILogger<VideoUploadController> logger)
        {
            _environment = environment;
            _logger = logger;
        }

        [HttpPost("upload")]
        public async Task<IActionResult> Upload(List<IFormFile> files)
        {
            var result = new UploadResult();

            try
            {
                if (files == null || files.Count == 0)
                {
                    result.Message = "No files were provided.";
                    return BadRequest(result);
                }

                var mediaPath = Path.Combine(_environment.WebRootPath, "media");
                if (!Directory.Exists(mediaPath))
                {
                    Directory.CreateDirectory(mediaPath);
                }

                foreach (var file in files)
                {
                    if (file.Length == 0)
                    {
                        result.Errors.Add($"File {file.FileName} is empty.");
                        continue;
                    }

                    // Check file size
                    if (file.Length > MaxFileSize)
                    {
                        result.Errors.Add($"File {file.FileName} exceeds the 200MB size limit.");
                        continue;
                    }

                    // Check file extension
                    var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
                    if (extension != ".mp4")
                    {
                        result.Errors.Add($"File {file.FileName} is not an MP4 file. Only MP4 files are allowed.");
                        continue;
                    }

                    try
                    {
                        var fileName = file.FileName;
                        var filePath = Path.Combine(mediaPath, fileName);

                        using (var stream = new FileStream(filePath, FileMode.Create))
                        {
                            await file.CopyToAsync(stream);
                        }

                        result.UploadedFiles.Add(fileName);
                        _logger.LogInformation($"Successfully uploaded: {fileName}");
                    }
                    catch (Exception ex)
                    {
                        result.Errors.Add($"Failed to upload {file.FileName}: {ex.Message}");
                        _logger.LogError(ex, $"Error uploading file {file.FileName}");
                    }
                }

                result.Success = result.UploadedFiles.Any();
                result.Message = result.Success 
                    ? $"Successfully uploaded {result.UploadedFiles.Count} file(s)."
                    : "No files were uploaded successfully.";

                if (result.Success)
                {
                    return Ok(result);
                }
                else
                {
                    return BadRequest(result);
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error during file upload");
                result.Message = "An error occurred during upload.";
                result.Errors.Add(ex.Message);
                return StatusCode(500, result);
            }
        }
    }
}