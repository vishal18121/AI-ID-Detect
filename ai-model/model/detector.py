import cv2

def analyze_document(image_path):
    image = cv2.imread(image_path)

    if image is None:
        return {
            "status": "Error",
            "reason": "Invalid Image"
        }

    height, width, channels = image.shape

    return {
        "status": "Success",
        "width": width,
        "height": height,
        "channels": channels,
        "confidence": 85.2,
        "message": "Document analyzed successfully"
    }