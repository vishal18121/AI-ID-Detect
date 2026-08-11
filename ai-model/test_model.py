import tensorflow as tf
import numpy as np

# -----------------------------
# Load trained model
# -----------------------------
MODEL_PATH = "id_forgery_model.keras"

model = tf.keras.models.load_model(MODEL_PATH)

print("================================")
print("Model loaded successfully!")
print("================================")

# -----------------------------
# Image to test
# -----------------------------
IMAGE_PATH = "templates/Images/fakes/alb_id_00_fake_6_25.jpg"

# -----------------------------
# Load and preprocess image
# -----------------------------
img = tf.keras.utils.load_img(
    IMAGE_PATH,
    target_size=(224, 224)
)

img_array = tf.keras.utils.img_to_array(img)

img_array = np.expand_dims(
    img_array,
    axis=0
)

img_array = img_array / 255.0

# -----------------------------
# Prediction
# -----------------------------
prediction = model.predict(img_array, verbose=0)[0][0]

print("Raw prediction:", float(prediction))

# -----------------------------
# Result
# -----------------------------
if prediction >= 0.5:
    print("Prediction: REAL")
else:
    print("Prediction: FORGED")

print("================================")