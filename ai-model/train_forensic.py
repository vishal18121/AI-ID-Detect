import cv2
import os
import numpy as np
import joblib

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report


DATASET_PATH = "templates/Images"


# ============================================================
# FEATURE EXTRACTION
# ============================================================

def extract_features(image_path):

    image = cv2.imread(image_path)

    if image is None:
        return None

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    # Resize for consistent processing
    gray = cv2.resize(gray, (512, 512))

    # --------------------------------------------------------
    # 1. Sharpness
    # --------------------------------------------------------

    sharpness = cv2.Laplacian(
        gray,
        cv2.CV_64F
    ).var()

    # --------------------------------------------------------
    # 2. Edge density
    # --------------------------------------------------------

    edges = cv2.Canny(
        gray,
        100,
        200
    )

    edge_density = np.mean(edges > 0)

    # --------------------------------------------------------
    # 3. Mean brightness
    # --------------------------------------------------------

    brightness = np.mean(gray)

    # --------------------------------------------------------
    # 4. Contrast
    # --------------------------------------------------------

    contrast = np.std(gray)

    # --------------------------------------------------------
    # 5. Noise estimate
    # --------------------------------------------------------

    blur = cv2.GaussianBlur(
        gray,
        (5, 5),
        0
    )

    noise = np.std(
        gray.astype(np.float32) -
        blur.astype(np.float32)
    )

    # --------------------------------------------------------
    # 6. Horizontal edge density
    # --------------------------------------------------------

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

    # --------------------------------------------------------
    # 7. Vertical edge density
    # --------------------------------------------------------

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

    # --------------------------------------------------------
    # 8. Color statistics
    # --------------------------------------------------------

    b, g, r = cv2.split(
        cv2.resize(
            image,
            (256, 256)
        )
    )

    blue_mean = np.mean(b)
    green_mean = np.mean(g)
    red_mean = np.mean(r)

    blue_std = np.std(b)
    green_std = np.std(g)
    red_std = np.std(r)

    return [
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
    ]


# ============================================================
# LOAD DATA
# ============================================================

X = []
y = []

folders = {
    "fakes": 0,
    "reals": 1
}

print("==============================")
print("EXTRACTING FEATURES")
print("==============================")

for folder_name, label in folders.items():

    folder_path = os.path.join(
        DATASET_PATH,
        folder_name
    )

    files = [
        f for f in os.listdir(folder_path)
        if f.lower().endswith(
            (".jpg", ".jpeg", ".png")
        )
    ]

    print(
        f"{folder_name}: {len(files)} images"
    )

    for i, filename in enumerate(files):

        path = os.path.join(
            folder_path,
            filename
        )

        features = extract_features(path)

        if features is not None:

            X.append(features)
            y.append(label)

        if (i + 1) % 200 == 0:
            print(
                f"Processed {i + 1}/{len(files)}"
            )


X = np.array(X)
y = np.array(y)


print()
print("Total samples:", len(X))
print("Feature count:", X.shape[1])


# ============================================================
# TRAIN / TEST SPLIT
# ============================================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)


# ============================================================
# RANDOM FOREST
# ============================================================

print()
print("==============================")
print("TRAINING FORENSIC MODEL")
print("==============================")


model = RandomForestClassifier(
    n_estimators=200,
    max_depth=12,
    random_state=42,
    class_weight="balanced"
)

model.fit(
    X_train,
    y_train
)


# ============================================================
# EVALUATION
# ============================================================

predictions = model.predict(X_test)

accuracy = accuracy_score(
    y_test,
    predictions
)

print()
print("==============================")
print("FORENSIC MODEL RESULTS")
print("==============================")

print(
    f"Accuracy: {accuracy * 100:.2f}%"
)

print()

print(
    classification_report(
        y_test,
        predictions,
        target_names=[
            "FORGED",
            "REAL"
        ]
    )
)


# ============================================================
# SAVE
# ============================================================

joblib.dump(
    model,
    "forensic_model.pkl"
)

print("==============================")
print("FORENSIC MODEL SAVED")
print("==============================")

print(
    "Saved as: forensic_model.pkl"
)