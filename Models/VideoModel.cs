namespace VideoUploadApp.Models
{
    public class VideoModel
    {
        public string FileName { get; set; } = string.Empty;
        public string FilePath { get; set; } = string.Empty;
        public long FileSize { get; set; }
        public DateTime UploadDate { get; set; }
        public string DisplayName { get; set; } = string.Empty;
    }

    public class UploadResult
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
        public List<string> UploadedFiles { get; set; } = new List<string>();
        public List<string> Errors { get; set; } = new List<string>();
    }
}