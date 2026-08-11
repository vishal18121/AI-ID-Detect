import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input

DATASET_PATH = "templates/Images"

IMG_SIZE = (224, 224)
BATCH_SIZE = 16
SEED = 42

# ============================================================
# LOAD DATASET
# ============================================================

train_data = tf.keras.utils.image_dataset_from_directory(
    DATASET_PATH,
    validation_split=0.2,
    subset="training",
    seed=SEED,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    label_mode="binary",
    shuffle=True
)

val_data = tf.keras.utils.image_dataset_from_directory(
    DATASET_PATH,
    validation_split=0.2,
    subset="validation",
    seed=SEED,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    label_mode="binary",
    shuffle=False
)

print("Classes:", train_data.class_names)

# IMPORTANT:
# fakes = 0
# reals = 1

# ============================================================
# PERFORMANCE
# ============================================================

AUTOTUNE = tf.data.AUTOTUNE

train_data = train_data.prefetch(AUTOTUNE)
val_data = val_data.prefetch(AUTOTUNE)

# ============================================================
# DATA AUGMENTATION
# ============================================================

augmentation = tf.keras.Sequential([
    layers.RandomRotation(0.03),
    layers.RandomZoom(0.08),
    layers.RandomContrast(0.1),
])

# ============================================================
# MOBILE NET V2
# ============================================================

base_model = MobileNetV2(
    input_shape=(224, 224, 3),
    include_top=False,
    weights="imagenet"
)

base_model.trainable = False

# ============================================================
# MODEL
# ============================================================

inputs = tf.keras.Input(shape=(224, 224, 3))

x = augmentation(inputs)

x = preprocess_input(x)

x = base_model(x, training=False)

x = layers.GlobalAveragePooling2D()(x)

x = layers.Dropout(0.3)(x)

x = layers.Dense(
    128,
    activation="relu"
)(x)

x = layers.Dropout(0.2)(x)

outputs = layers.Dense(
    1,
    activation="sigmoid"
)(x)

model = models.Model(inputs, outputs)

# ============================================================
# PHASE 1
# ============================================================

model.compile(
    optimizer=tf.keras.optimizers.Adam(
        learning_rate=0.0001
    ),
    loss="binary_crossentropy",
    metrics=["accuracy"]
)

print("\n==============================")
print("PHASE 1 TRAINING")
print("==============================")

model.fit(
    train_data,
    validation_data=val_data,
    epochs=5
)

# ============================================================
# PHASE 2 - FINE TUNING
# ============================================================

print("\n==============================")
print("PHASE 2 - FINE TUNING")
print("==============================")

base_model.trainable = True

# Freeze first layers
for layer in base_model.layers[:-30]:
    layer.trainable = False

model.compile(
    optimizer=tf.keras.optimizers.Adam(
        learning_rate=0.00001
    ),
    loss="binary_crossentropy",
    metrics=["accuracy"]
)

model.fit(
    train_data,
    validation_data=val_data,
    epochs=5
)

# ============================================================
# SAVE
# ============================================================

model.save("id_forgery_model.keras")

print("\n==============================")
print("MODEL TRAINING COMPLETED")
print("==============================")

print("Saved as: id_forgery_model.keras")