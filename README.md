# 🚀 Serverless QR Code Generator

A serverless web application that generates QR codes for user-provided URLs and stores them in AWS S3 using AWS Lambda. The project follows a fully serverless architecture, ensuring scalability, low cost, and minimal infrastructure management.

## 📌 Project Overview

The Serverless QR Code Generator allows users to input a URL via a simple web interface. The backend, powered by AWS Lambda, generates a QR code image and stores it in an Amazon S3 bucket. The generated QR code is then returned to the user in real time.

## 🏗️ Architecture

```
User Browser
     ↓
HTML / CSS Frontend
     ↓
AWS API Gateway
     ↓
AWS Lambda (Python)
     ↓
QR Code Generation
     ↓
Amazon S3 (Image Storage)
     ↓
QR Code URL Returned to User
```

## ✨ Features

- Generate QR codes for any valid URL
- Fully serverless architecture (no servers to manage)
- Real-time QR code generation and preview
- Secure and scalable image storage using Amazon S3
- Cost-effective and highly available solution
- Responsive web interface with modern UI
- Download and copy functionality for generated QR codes

## 🧰 Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Python
- **Cloud Services**: AWS Lambda, API Gateway, Amazon S3
- **Libraries**: boto3, qrcode, Pillow
- **Architecture**: Serverless
- **Infrastructure as Code**: AWS CloudFormation

## 📂 Project Structure

```
serverless-qr-code-generator/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── lambda_function.py
│   └── requirements.txt
│
├── infrastructure/
│   └── cloudformation.yaml
│
├── deployment/
│   ├── deploy.sh
│   └── local-test.py
│
├── .gitignore
└── README.md
```

## 🖥️ Frontend Overview

The frontend consists of a modern, responsive HTML page where users can:
- Enter a URL and generate a QR code
- View the generated QR code in real-time
- Download the QR code image
- Copy the QR code URL to clipboard

The request is sent to an AWS API Gateway endpoint, which triggers the Lambda function.

## 🧠 Backend Overview

The backend uses an AWS Lambda function written in Python. It:
1. Receives the URL from API Gateway
2. Validates the URL format
3. Generates a QR code using the `qrcode` library
4. Uploads the image to an S3 bucket
5. Returns the public S3 URL of the QR code

## ☁️ AWS Setup

1. **Create an Amazon S3 bucket** (enable public read access for QR code images)
2. **Create an AWS Lambda function** (Python 3.9+)
3. **Attach an IAM role** with permissions for S3 access
4. **Create an API Gateway** with a POST method
5. **Enable CORS** on the API Gateway
6. **Connect API Gateway** to the Lambda function
7. **Deploy the API** and update the frontend with the API endpoint

## 🚀 Quick Deployment

### Using the Automated Script
```bash
# Make the deployment script executable
chmod +x deployment/deploy.sh

# Deploy the entire application
./deployment/deploy.sh deploy

# Check deployment status
./deployment/deploy.sh status

# Destroy infrastructure (when needed)
./deployment/deploy.sh destroy
```

### Manual Deployment
1. Deploy the CloudFormation template
2. Package and upload the Lambda function
3. Update the API Gateway endpoint in the frontend
4. Upload frontend files to S3

## 📘 Learning Outcomes

- Understanding and implementing **serverless architecture**
- Hands-on experience with **AWS Lambda** and **API Gateway**
- Working with **Amazon S3** for object storage
- **API integration** between frontend and backend
- **Image handling** in a serverless environment
- **IAM roles** and permissions management
- **Infrastructure as Code** with CloudFormation
- **CORS configuration** for web applications

## 🧪 Future Enhancements

- [ ] Store URL history using **Amazon DynamoDB**
- [ ] Add QR code expiration and cleanup logic
- [ ] Implement user authentication with **AWS Cognito**
- [ ] Improve UI with a modern frontend framework (React/Vue)
- [ ] Add custom QR code styling and branding options
- [ ] Implement analytics and usage tracking
- [ ] Add batch QR code generation
- [ ] Support for different QR code formats and sizes

## 🔧 Local Development

### Prerequisites
- Python 3.9+
- AWS CLI configured
- Node.js (for frontend development)

### Testing Lambda Function Locally
```bash
python deployment/local-test.py
```

### Frontend Development
```bash
# Serve frontend locally
cd frontend
python -m http.server 8000
```

## 📊 Performance & Costs

- **Cold Start**: ~2-3 seconds for Lambda initialization
- **Warm Execution**: ~200-500ms for QR code generation
- **Storage**: S3 standard pricing for image storage
- **Compute**: Lambda pricing based on execution time
- **API Calls**: API Gateway request pricing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- AWS Documentation and Examples
- QRCode Python Library
- Serverless Architecture Patterns

---

**Built with ❤️ using AWS Serverless Technologies**