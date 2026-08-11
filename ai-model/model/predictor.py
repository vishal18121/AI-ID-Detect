import os
import cv2
import joblib
import numpy as np

# ============================================================
# LOAD FORENSIC MODEL
# ============================================================

FORENSIC_MODEL_PATH = "forensic_model.pkl"

forensic_model = joblib.load(
    FORENSIC_MODEL_PATH
)


# ============================================================
# FEATURE EXTRACTION
# ============================================================

def extract_features(image):

    gray = cv2.cvtColor(
        image,
        cv2.COLOR_BGR2GRAY
    )

    gray = cv2.resize(
        gray,
        (512, 512)
    )

    # 1. Sharpness
    sharpness = cv2.Laplacian(
        gray,
        cv2.CV_64F
    ).var()

    # 2. Edge density
    edges = cv2.Canny(
        gray,
        100,
        200
    )

    edge_density = np.mean(
        edges > 0
    )

    # 3. Brightness
    brightness = np.mean(gray)

    # 4. Contrast
    contrast = np.std(gray)

    # 5. Noise
    blur = cv2.GaussianBlur(
        gray,
        (5, 5),
        0
    )

    noise = np.std(
        gray.astype(np.float32)
        - blur.astype(np.float32)
    )

    # 6. Horizontal edges
    sobel_x = cv2.Sobel(
        gray,
        cv2.CV_64F,
        1,
        0,
        ksize=3
    )

    horizontal_edges = np.mean(
        np.abs(sobel_x)
    )

    # 7. Vertical edges
    sobel_y = cv2.Sobel(
        gray,
        cv2.CV_64F,
        0,
        1,
        ksize=3
    )

    vertical_edges = np.mean(
        np.abs(sobel_y)
    )

    # 8-13. Color statistics
    resized = cv2.resize(
        image,
        (256, 256)
    )

    b, g, r = cv2.split(resized)

    blue_mean = np.mean(b)
    green_mean = np.mean(g)
    red_mean = np.mean(r)

    blue_std = np.std(b)
    green_std = np.std(g)
    red_std = np.std(r)

    return np.array([[
        sharpness,
        edge_density,
        brightness,
        contrast,
        noise,
        horizontal_edges,
        vertical_edges,
        blue_mean,
        green_mean,
        red_mean,
        blue_std,
        green_std,
        red_std
    ]])


# ============================================================
# PREDICT DOCUMENT
# ============================================================

def predict_document(image_path):

    image = cv2.imread(image_path)

    if image is None:

        return {
            "status": "Error",
            "confidence": 0,
            "reason": "Invalid image"
        }

    height, width = image.shape[:2]

    # --------------------------------------------------------
    # FORENSIC ML
    # --------------------------------------------------------

    features = extract_features(image)

    probabilities = forensic_model.predict_proba(
        features
    )[0]

    forged_probability = probabilities[0]
    real_probability = probabilities[1]

    # --------------------------------------------------------
    # IMAGE ANALYSIS
    # --------------------------------------------------------

    gray = cv2.cvtColor(
        image,
        cv2.COLOR_BGR2GRAY
    )

    sharpness = cv2.Laplacian(
        gray,
        cv2.CV_64F
    ).var()

    edges = cv2.Canny(
        gray,
        100,
        200
    )

    edge_density = np.mean(
        edges > 0
    )

    # --------------------------------------------------------
    # QR CODE
    # --------------------------------------------------------

    qr_detector = cv2.QRCodeDetector()

    try:

        qr_data, points, _ = (
            qr_detector.detectAndDecode(image)
        )

        qr_detected = points is not None

    except Exception:

        qr_detected = False

    # --------------------------------------------------------
    # FINAL SCORE
    # --------------------------------------------------------

    indicators = []

    score = forged_probability * 100

    # Sharpness
    if sharpness < 40:

        score += 8

        indicators.append(
            "Image appears blurry"
        )

    elif sharpness > 100:

        indicators.append(
            "Good image sharpness"
        )

    else:

        indicators.append(
            "Moderate image sharpness"
        )

    # Structure
    if edge_density > 0.05:

        indicators.append(
            "Document structure detected"
        )

    else:

        score += 5

        indicators.append(
            "Weak document structure"
        )

    # QR
    if qr_detected:

        indicators.append(
            "QR code detected"
        )

    else:

        score += 3

        indicators.append(
            "No QR code detected"
        )

    # Keep score within range
    score = max(
        0,
        min(
            98,
            score
        )
    )

    # --------------------------------------------------------
    # CLASSIFICATION
    # --------------------------------------------------------

    if score >= 70:

        status = "Likely Forged"

    elif score >= 45:

        status = "Suspicious"

    else:

        status = "Likely Genuine"

    confidence = round(
        max(
            real_probability,
            forged_probability
        ) * 100,
        2
    )

    return {

        "status": status,

        "confidence": confidence,

        "reason": " | ".join(
            indicators
        ),

        "document_info": {

            "width": width,

            "height": height,

            "sharpness": round(
                sharpness,
                2
            ),

            "edge_density": round(
                float(edge_density),
                4
            ),

            "qr_detected": qr_detected,

            "forged_probability": round(
                float(forged_probability),
                4
            ),

            "real_probability": round(
                float(real_probability),
                4
            )
        }
    }