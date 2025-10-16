from flask import Flask, request, jsonify
from flask_cors import CORS
from io import BytesIO
from PIL import Image
import numpy as np
import base64
from keras.models import Sequential,load_model

app = Flask(__name__)
CORS(app)

# Load your model once
MODEL_PATH = "models/model.h5"
model = load_model(MODEL_PATH)

# Diagnostic messages
messages = {
    'cyst': "A swelling filled with fluid. Often benign but can cause discomfort. It is hazardous.",
    'normal': "This person is healthy.",
    'stone': "Kidney stone formation. It can cause severe pain and urinary issues.",
    'tumor': "Abnormal growth of tissue. It can lead to cancerous conditions."
}

def process_uploaded_image(file):
    img = Image.open(file).convert("RGB")
    input_size = (128,128)
    img_resized = img.resize(input_size)
    img_array = np.array(img_resized)/255.0
    img_array = np.expand_dims(img_array, axis=0)

    # Model prediction
    pred = model.predict(img_array)
    predicted_class = np.argmax(pred, axis=1)[0]  # assuming classification model
    class_labels = ['cyst', 'normal', 'stone', 'tumor']
    label = class_labels[predicted_class]

    # Optionally generate a processed image (example: just return original)
    processed_img = img  # or any post-processed version

    return processed_img, label
@app.route("/process", methods=["POST"])
def process_image():
    print("Request received")  # Debug

    if 'file' not in request.files:
        print("No file in request.files:", request.files)
        return jsonify({"error": "No image file found"}), 400

    file = request.files['file']
    print("Received file:", file.filename)  # Debug

    try:
        processed_img, label = process_uploaded_image(file)
        print("Prediction label:", label)  # Debug

        # Convert processed image to base64
        buf = BytesIO()
        processed_img.save(buf, format='PNG')
        img_base64 = base64.b64encode(buf.getvalue()).decode('utf-8')

        return jsonify({
            "processed_image": f"data:image/png;base64,{img_base64}",
            "diagnosis": label,
            "message": messages[label]
        })

    except Exception as e:
        print("Error processing image:", str(e))
        return jsonify({"error": str(e)}), 500

@app.route("/")
def home():
    return "✅ Flask Image Processing Server is Running!"

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
