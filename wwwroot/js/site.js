var VideoManager = /** @class */ (function () {
    function VideoManager() {
        this.currentVideo = null;
        this.playerContainer = null;
        this.init();
    }
    VideoManager.prototype.init = function () {
        var _this = this;
        this.playerContainer = document.getElementById('videoPlayerContainer');
        // Bind event listeners
        document.addEventListener('DOMContentLoaded', function () {
            _this.bindVideoCardEvents();
            _this.bindPlayerEvents();
            _this.bindUploadEvents();
        });
    };
    VideoManager.prototype.bindVideoCardEvents = function () {
        var _this = this;
        var videoCards = document.querySelectorAll('.video-card');
        videoCards.forEach(function (card) {
            card.addEventListener('click', function (e) {
                var target = e.currentTarget;
                var videoPath = target.dataset.videoPath;
                var videoName = target.dataset.videoName;
                if (videoPath && videoName) {
                    _this.playVideo(videoPath, videoName);
                }
            });
        });
    };
    VideoManager.prototype.bindPlayerEvents = function () {
        var _this = this;
        var closeButton = document.getElementById('closeVideoPlayer');
        if (closeButton) {
            closeButton.addEventListener('click', function () {
                _this.closePlayer();
            });
        }
        // Close player when clicking outside video
        if (this.playerContainer) {
            this.playerContainer.addEventListener('click', function (e) {
                if (e.target === _this.playerContainer) {
                    _this.closePlayer();
                }
            });
        }
        // ESC key to close player
        document.addEventListener('keydown', function (e) {
            var _a;
            if (e.key === 'Escape' && ((_a = _this.playerContainer) === null || _a === void 0 ? void 0 : _a.style.display) !== 'none') {
                _this.closePlayer();
            }
        });
    };
    VideoManager.prototype.bindUploadEvents = function () {
        var _this = this;
        var fileInput = document.getElementById('fileInput');
        var browseButton = document.getElementById('browseButton');
        var uploadArea = document.getElementById('uploadArea');
        var uploadButton = document.getElementById('uploadButton');
        var clearButton = document.getElementById('clearButton');
        var uploadForm = document.querySelector('.upload-form');
        if (!fileInput)
            return; // Not on upload page
        // Browse button click
        browseButton === null || browseButton === void 0 ? void 0 : browseButton.addEventListener('click', function () {
            fileInput.click();
        });
        // Upload area click
        uploadArea === null || uploadArea === void 0 ? void 0 : uploadArea.addEventListener('click', function (e) {
            if (e.target === uploadArea || e.target === uploadArea.querySelector('.upload-icon') ||
                e.target === uploadArea.querySelector('h3') || e.target === uploadArea.querySelector('p')) {
                fileInput.click();
            }
        });
        // File input change
        fileInput.addEventListener('change', function () {
            _this.updateFileList(fileInput.files);
        });
        // Drag and drop
        uploadArea === null || uploadArea === void 0 ? void 0 : uploadArea.addEventListener('dragover', function (e) {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });
        uploadArea === null || uploadArea === void 0 ? void 0 : uploadArea.addEventListener('dragleave', function () {
            uploadArea.classList.remove('drag-over');
        });
        uploadArea === null || uploadArea === void 0 ? void 0 : uploadArea.addEventListener('drop', function (e) {
            var _a;
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            var files = (_a = e.dataTransfer) === null || _a === void 0 ? void 0 : _a.files;
            if (files) {
                fileInput.files = files;
                _this.updateFileList(files);
            }
        });
        // Clear button
        clearButton === null || clearButton === void 0 ? void 0 : clearButton.addEventListener('click', function () {
            _this.clearFileSelection(fileInput);
        });
        // Form submit with loading state
        uploadForm === null || uploadForm === void 0 ? void 0 : uploadForm.addEventListener('submit', function (e) {
            if (fileInput.files && fileInput.files.length > 0) {
                _this.showUploadLoading(true);
            }
        });
    };
    VideoManager.prototype.playVideo = function (videoPath, videoName) {
        var videoPlayer = document.getElementById('videoPlayer');
        var currentVideoTitle = document.getElementById('currentVideoTitle');
        if (!videoPlayer || !this.playerContainer)
            return;
        // Stop current video if playing
        if (this.currentVideo && !this.currentVideo.paused) {
            this.currentVideo.pause();
        }
        // Set new video
        videoPlayer.src = videoPath;
        this.currentVideo = videoPlayer;
        // Update title
        if (currentVideoTitle) {
            currentVideoTitle.textContent = videoName;
        }
        // Show player
        this.playerContainer.style.display = 'block';
        // Auto-play the video
        videoPlayer.play().catch(function () {
            // Auto-play might be blocked, that's okay
        });
        // Focus on player for keyboard navigation
        videoPlayer.focus();
    };
    VideoManager.prototype.closePlayer = function () {
        if (this.currentVideo) {
            this.currentVideo.pause();
            this.currentVideo.src = '';
            this.currentVideo = null;
        }
        if (this.playerContainer) {
            this.playerContainer.style.display = 'none';
        }
    };
    VideoManager.prototype.updateFileList = function (files) {
        var fileList = document.getElementById('fileList');
        var selectedFiles = document.getElementById('selectedFiles');
        var uploadButton = document.getElementById('uploadButton');
        var clearButton = document.getElementById('clearButton');
        if (!files || files.length === 0) {
            if (fileList)
                fileList.style.display = 'none';
            if (uploadButton)
                uploadButton.disabled = true;
            if (clearButton)
                clearButton.disabled = true;
            return;
        }
        // Show file list
        if (fileList)
            fileList.style.display = 'block';
        if (uploadButton)
            uploadButton.disabled = false;
        if (clearButton)
            clearButton.disabled = false;
        // Update file list
        if (selectedFiles) {
            selectedFiles.innerHTML = '';
            Array.from(files).forEach(function (file) {
                var li = document.createElement('li');
                li.className = 'file-item';
                var isValidFile = file.type === 'video/mp4' && file.size <= 200 * 1024 * 1024;
                var sizeText = (file.size / 1024 / 1024).toFixed(2) + ' MB';
                li.innerHTML = "\n                    <span class=\"file-name " + (isValidFile ? '' : 'invalid') + "\">" + file.name + "</span>\n                    <span class=\"file-size\">" + sizeText + "</span>\n                    " + (!isValidFile ? '<span class="file-error">Invalid file (must be MP4, max 200MB)</span>' : '') + "\n                ";
                selectedFiles.appendChild(li);
            });
        }
    };
    VideoManager.prototype.clearFileSelection = function (fileInput) {
        fileInput.value = '';
        fileInput.files = null;
        this.updateFileList(null);
    };
    VideoManager.prototype.showUploadLoading = function (show) {
        var uploadButton = document.getElementById('uploadButton');
        var uploadText = uploadButton === null || uploadButton === void 0 ? void 0 : uploadButton.querySelector('.upload-text');
        var uploadSpinner = uploadButton === null || uploadButton === void 0 ? void 0 : uploadButton.querySelector('.upload-spinner');
        if (uploadButton) {
            uploadButton.disabled = show;
        }
        if (uploadText && uploadSpinner) {
            uploadText.style.display = show ? 'none' : 'inline';
            uploadSpinner.style.display = show ? 'inline' : 'none';
        }
    };
    return VideoManager;
}());
// Initialize the video manager
var videoManager = new VideoManager();