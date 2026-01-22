// QR Code Generator Frontend JavaScript

class QRCodeGenerator {
    constructor() {
        this.apiEndpoint = 'YOUR_API_GATEWAY_ENDPOINT'; // Replace with your API Gateway URL
        this.initializeElements();
        this.attachEventListeners();
    }

    initializeElements() {
        this.form = document.getElementById('qr-form');
        this.urlInput = document.getElementById('url-input');
        this.generateBtn = document.getElementById('generate-btn');
        this.spinner = document.getElementById('spinner');
        this.resultSection = document.getElementById('result-section');
        this.qrImage = document.getElementById('qr-image');
        this.generatedUrl = document.getElementById('generated-url');
        this.generatedTime = document.getElementById('generated-time');
        this.downloadBtn = document.getElementById('download-btn');
        this.copyBtn = document.getElementById('copy-btn');
        this.errorMessage = document.getElementById('error-message');
    }

    attachEventListeners() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.downloadBtn.addEventListener('click', () => this.downloadQRCode());
        this.copyBtn.addEventListener('click', () => this.copyQRUrl());
        this.urlInput.addEventListener('input', () => this.clearError());
    }

    async handleSubmit(event) {
        event.preventDefault();
        
        const url = this.urlInput.value.trim();
        if (!this.validateUrl(url)) {
            this.showError('Please enter a valid URL');
            return;
        }

        this.setLoadingState(true);
        this.clearError();

        try {
            const response = await this.generateQRCode(url);
            this.displayResult(response, url);
        } catch (error) {
            this.showError(error.message || 'Failed to generate QR code. Please try again.');
        } finally {
            this.setLoadingState(false);
        }
    }

    validateUrl(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }

    async generateQRCode(url) {
        const response = await fetch(this.apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url: url })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }

        return await response.json();
    }

    displayResult(response, originalUrl) {
        this.qrImage.src = response.qr_code_url;
        this.qrImage.onload = () => {
            this.resultSection.classList.add('active');
        };
        
        this.generatedUrl.textContent = originalUrl;
        this.generatedTime.textContent = new Date().toLocaleString();
        
        // Store for download/copy functionality
        this.currentQRUrl = response.qr_code_url;
        this.currentOriginalUrl = originalUrl;
    }

    setLoadingState(isLoading) {
        this.generateBtn.disabled = isLoading;
        this.generateBtn.classList.toggle('loading', isLoading);
        this.spinner.classList.toggle('active', isLoading);
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.classList.add('active');
        this.resultSection.classList.remove('active');
    }

    clearError() {
        this.errorMessage.classList.remove('active');
    }

    async downloadQRCode() {
        if (!this.currentQRUrl) return;

        try {
            const response = await fetch(this.currentQRUrl);
            const blob = await response.blob();
            
            const downloadUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = `qr-code-${Date.now()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(downloadUrl);
            
            this.showSuccessMessage('QR code downloaded successfully!');
        } catch (error) {
            this.showError('Failed to download QR code');
        }
    }

    async copyQRUrl() {
        if (!this.currentQRUrl) return;

        try {
            await navigator.clipboard.writeText(this.currentQRUrl);
            this.showSuccessMessage('QR code URL copied to clipboard!');
        } catch (error) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = this.currentQRUrl;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            this.showSuccessMessage('QR code URL copied to clipboard!');
        }
    }

    showSuccessMessage(message) {
        // Create temporary success message
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.textContent = message;
        successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(successDiv);
        
        setTimeout(() => {
            successDiv.remove();
        }, 3000);
    }
}

// Add CSS for success message animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new QRCodeGenerator();
});

// Add some demo functionality for testing without backend
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('Demo mode: Replace API endpoint with your actual AWS API Gateway URL');
}