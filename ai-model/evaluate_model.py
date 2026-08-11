import tensorflow as tf
import numpy as np
import os

MODEL_PATH = "id_forgery_model.keras"

model = tf.keras.models.load_model(MODEL_PATH)

print("Model loaded successfully!")

folders = {
    "REAL": "templates/Images/reals",
    "FORGED": "templates/Images/fakes"
}

for label, folder in folders.items():

    files = [
        f for f in os.listdir(folder)
        if f.lower().endswith((".jpg", ".jpeg", ".png"))
    ]

    print("\n==============================")
    print(label)
    print("==============================")

    for filename in files[:10]:

        path = os.path.join(folder, filename)

        img = tf.keras.utils.load_img(
            path,
            target_size=(224, 224)
        )

        img_array = tf.keras.utils.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)

        img_array = tf.keras.applications.mobilenet_v2.preprocess_input(
            img_array
        )

        prediction = float(
            model.predict(img_array, verbose=0)[0][0]
        )

        print(
            filename,
            "=>",
            round(prediction, 4)
        )

print("\nEvaluation completed.")