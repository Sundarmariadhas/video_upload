class VideoManager {
    private currentVideo: HTMLVideoElement | null = null;
    private playerContainer: HTMLElement | null = null;

    constructor() {
        this.init();
    }

    private init(): void {
        this.playerContainer = document.getElementById('videoPlayerContainer');
        
        // Bind event listeners
        document.addEventListener('DOMContentLoaded', () => {
            this.bindVideoCardEvents();
            this.bindPlayerEvents();
            this.bindUploadEvents();
        });
    }

    private bindVideoCardEvents(): void {
        const videoCards = document.querySelectorAll('.video-card');
        
        videoCards.forEach(card => {
            card.addEventListener('click', (e) => {
                const target = e.currentTarget as HTMLElement;
                const videoPath = target.dataset.videoPath;
                const videoName = target.dataset.videoName;
                
                if (videoPath && videoName) {
                    this.playVideo(videoPath, videoName);
                }
            });
        });
    }

    private bindPlayerEvents(): void {
        const closeButton = document.getElementById('closeVideoPlayer');
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                this.closePlayer();
            });
        }

        // Close player when clicking outside video
        if (this.playerContainer) {
            this.playerContainer.addEventListener('click', (e) => {
                if (e.target === this.playerContainer) {
                    this.closePlayer();
                }
            });
        }

        // ESC key to close player
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.playerContainer?.style.display !== 'none') {
                this.closePlayer();
            }
        });
    }

    private bindUploadEvents(): void {
        const fileInput = document.getElementById('fileInput') as HTMLInputElement;
        const browseButton = document.getElementById('browseButton');
        const uploadArea = document.getElementById('uploadArea');
        const uploadButton = document.getElementById('uploadButton') as HTMLButtonElement;
        const clearButton = document.getElementById('clearButton') as HTMLButtonElement;
        const uploadForm = document.querySelector('.upload-form') as HTMLFormElement;

        if (!fileInput) return; // Not on upload page

        // Browse button click
        browseButton?.addEventListener('click', () => {
            fileInput.click();
        });

        // Upload area click
        uploadArea?.addEventListener('click', (e) => {
            if (e.target === uploadArea || e.target === uploadArea.querySelector('.upload-icon') || 
                e.target === uploadArea.querySelector('h3') || e.target === uploadArea.querySelector('p')) {
                fileInput.click();
            }
        });

        // File input change
        fileInput.addEventListener('change', () => {
            this.updateFileList(fileInput.files);
        });

        // Drag and drop
        uploadArea?.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });

        uploadArea?.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });

        uploadArea?.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            
            const files = e.dataTransfer?.files;
            if (files) {
                fileInput.files = files;
                this.updateFileList(files);
            }
        });

        // Clear button
        clearButton?.addEventListener('click', () => {
            this.clearFileSelection(fileInput);
        });

        // Form submit with loading state
        uploadForm?.addEventListener('submit', (e) => {
            if (fileInput.files && fileInput.files.length > 0) {
                this.showUploadLoading(true);
            }
        });
    }

    private playVideo(videoPath: string, videoName: string): void {
        const videoPlayer = document.getElementById('videoPlayer') as HTMLVideoElement;
        const currentVideoTitle = document.getElementById('currentVideoTitle');
        
        if (!videoPlayer || !this.playerContainer) return;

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
        videoPlayer.play().catch(() => {
            // Auto-play might be blocked, that's okay
        });

        // Focus on player for keyboard navigation
        videoPlayer.focus();
    }

    private closePlayer(): void {
        if (this.currentVideo) {
            this.currentVideo.pause();
            this.currentVideo.src = '';
            this.currentVideo = null;
        }
        
        if (this.playerContainer) {
            this.playerContainer.style.display = 'none';
        }
    }

    private updateFileList(files: FileList | null): void {
        const fileList = document.getElementById('fileList');
        const selectedFiles = document.getElementById('selectedFiles');
        const uploadButton = document.getElementById('uploadButton') as HTMLButtonElement;
        const clearButton = document.getElementById('clearButton') as HTMLButtonElement;

        if (!files || files.length === 0) {
            if (fileList) fileList.style.display = 'none';
            if (uploadButton) uploadButton.disabled = true;
            if (clearButton) clearButton.disabled = true;
            return;
        }

        // Show file list
        if (fileList) fileList.style.display = 'block';
        if (uploadButton) uploadButton.disabled = false;
        if (clearButton) clearButton.disabled = false;

        // Update file list
        if (selectedFiles) {
            selectedFiles.innerHTML = '';
            
            Array.from(files).forEach(file => {
                const li = document.createElement('li');
                li.className = 'file-item';
                
                const isValidFile = file.type === 'video/mp4' && file.size <= 200 * 1024 * 1024;
                const sizeText = (file.size / 1024 / 1024).toFixed(2) + ' MB';
                
                li.innerHTML = `
                    <span class="file-name ${isValidFile ? '' : 'invalid'}">${file.name}</span>
                    <span class="file-size">${sizeText}</span>
                    ${!isValidFile ? '<span class="file-error">Invalid file (must be MP4, max 200MB)</span>' : ''}
                `;
                
                selectedFiles.appendChild(li);
            });
        }
    }

    private clearFileSelection(fileInput: HTMLInputElement): void {
        fileInput.value = '';
        fileInput.files = null;
        this.updateFileList(null);
    }

    private showUploadLoading(show: boolean): void {
        const uploadButton = document.getElementById('uploadButton') as HTMLButtonElement;
        const uploadText = uploadButton?.querySelector('.upload-text') as HTMLElement;
        const uploadSpinner = uploadButton?.querySelector('.upload-spinner') as HTMLElement;

        if (uploadButton) {
            uploadButton.disabled = show;
        }
        
        if (uploadText && uploadSpinner) {
            uploadText.style.display = show ? 'none' : 'inline';
            uploadSpinner.style.display = show ? 'inline' : 'none';
        }
    }
}

// Initialize the video manager
const videoManager = new VideoManager();