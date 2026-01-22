import json
import boto3
import qrcode
import io
import base64
import uuid
from datetime import datetime
from urllib.parse import urlparse
import logging

# Configure logging
logger = logging.getLogger()
logger.setLevel(logging.INFO)

# Initialize AWS clients
s3_client = boto3.client('s3')

# Configuration
S3_BUCKET = 'your-qr-codes-bucket'  # Replace with your S3 bucket name
S3_REGION = 'us-east-1'  # Replace with your AWS region

def lambda_handler(event, context):
    """
    AWS Lambda function to generate QR codes and store them in S3
    """
    
    # Set CORS headers
    headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
    }
    
    try:
        # Handle preflight OPTIONS request
        if event['httpMethod'] == 'OPTIONS':
            return {
                'statusCode': 200,
                'headers': headers,
                'body': json.dumps({'message': 'CORS preflight'})
            }
        
        # Parse request body
        if 'body' not in event or not event['body']:
            return create_error_response('Request body is required', 400, headers)
        
        try:
            body = json.loads(event['body'])
        except json.JSONDecodeError:
            return create_error_response('Invalid JSON in request body', 400, headers)
        
        # Validate URL
        url = body.get('url', '').strip()
        if not url:
            return create_error_response('URL is required', 400, headers)
        
        if not is_valid_url(url):
            return create_error_response('Invalid URL format', 400, headers)
        
        # Generate QR code
        qr_code_data = generate_qr_code(url)
        
        # Upload to S3
        s3_url = upload_to_s3(qr_code_data, url)
        
        # Return success response
        response_data = {
            'success': True,
            'qr_code_url': s3_url,
            'original_url': url,
            'generated_at': datetime.utcnow().isoformat() + 'Z'
        }
        
        logger.info(f"Successfully generated QR code for URL: {url}")
        
        return {
            'statusCode': 200,
            'headers': headers,
            'body': json.dumps(response_data)
        }
        
    except Exception as e:
        logger.error(f"Error generating QR code: {str(e)}")
        return create_error_response('Internal server error', 500, headers)

def is_valid_url(url):
    """
    Validate URL format
    """
    try:
        result = urlparse(url)
        return all([result.scheme, result.netloc])
    except Exception:
        return False

def generate_qr_code(url):
    """
    Generate QR code for the given URL
    """
    try:
        # Create QR code instance
        qr = qrcode.QRCode(
            version=1,  # Controls the size of the QR Code
            error_correction=qrcode.constants.ERROR_CORRECT_L,
            box_size=10,
            border=4,
        )
        
        # Add data to QR code
        qr.add_data(url)
        qr.make(fit=True)
        
        # Create QR code image
        qr_image = qr.make_image(fill_color="black", back_color="white")
        
        # Convert to bytes
        img_buffer = io.BytesIO()
        qr_image.save(img_buffer, format='PNG')
        img_buffer.seek(0)
        
        return img_buffer.getvalue()
        
    except Exception as e:
        logger.error(f"Error generating QR code: {str(e)}")
        raise Exception("Failed to generate QR code")

def upload_to_s3(qr_code_data, original_url):
    """
    Upload QR code image to S3 and return public URL
    """
    try:
        # Generate unique filename
        file_id = str(uuid.uuid4())
        filename = f"qr-codes/{file_id}.png"
        
        # Upload to S3
        s3_client.put_object(
            Bucket=S3_BUCKET,
            Key=filename,
            Body=qr_code_data,
            ContentType='image/png',
            Metadata={
                'original_url': original_url,
                'generated_at': datetime.utcnow().isoformat()
            }
        )
        
        # Generate public URL
        s3_url = f"https://{S3_BUCKET}.s3.{S3_REGION}.amazonaws.com/{filename}"
        
        logger.info(f"Successfully uploaded QR code to S3: {s3_url}")
        return s3_url
        
    except Exception as e:
        logger.error(f"Error uploading to S3: {str(e)}")
        raise Exception("Failed to upload QR code to storage")

def create_error_response(message, status_code, headers):
    """
    Create standardized error response
    """
    return {
        'statusCode': status_code,
        'headers': headers,
        'body': json.dumps({
            'success': False,
            'error': message,
            'timestamp': datetime.utcnow().isoformat() + 'Z'
        })
    }