import os
import re
import uuid
import base64
import numpy as np
import requests as http_requests
from flask import Flask, request, render_template, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from werkzeug.utils import secure_filename
import cv2
try:
    from tensorflow.keras.models import load_model
    from tensorflow.keras.preprocessing.image import img_to_array
except ImportError:
    from keras.models import load_model
    from keras.preprocessing.image import img_to_array

# Initialize Flask app
app = Flask(__name__)

# Base directory (independent of current working directory)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load environment variables from .env
load_dotenv(os.path.join(BASE_DIR, '.env'))

# Configure CORS for local development and deployed Vercel frontend
allowed_origins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:3000',
]
frontend_url_env = os.getenv('FRONTEND_URL', '').strip()
if frontend_url_env:
    for origin in frontend_url_env.split(','):
        cleaned = origin.strip().rstrip('/')
        if cleaned and cleaned not in allowed_origins:
            allowed_origins.append(cleaned)

CORS(app, resources={r"/api/*": {"origins": allowed_origins}, r"/health": {"origins": "*"}})

# Configuration
UPLOAD_FOLDER = os.path.join(BASE_DIR, 'static', 'uploads')
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}

# Gemini API Configuration — loads up to 5 keys from .env for automatic rotation
GEMINI_API_KEYS = []
for i in range(1, 6):
    key = os.getenv(f'GEMINI_API_KEY_{i}', '').strip()
    if key and not key.startswith('YOUR_'):
        GEMINI_API_KEYS.append(key)

if not GEMINI_API_KEYS:
    print("⚠️  WARNING: No valid Gemini API keys found in .env file!")
    print("   Add your keys as GEMINI_API_KEY_1, GEMINI_API_KEY_2, etc.")
else:
    print(f"✅ Loaded {len(GEMINI_API_KEYS)} Gemini API key(s) for rotation.")

# FIX 5: Use a single shared constant for the Gemini base URL everywhere
GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent'

# OpenRouter API Configuration — used for AI-powered leaf image validation
OPENROUTER_API_KEY = os.getenv('OPENROUTER_API_KEY', '').strip()
if OPENROUTER_API_KEY and not OPENROUTER_API_KEY.startswith('YOUR_'):
    print("✅ OpenRouter API key loaded for leaf validation.")
else:
    OPENROUTER_API_KEY = ''
    print("⚠️  WARNING: No valid OpenRouter API key found. Leaf validation will be skipped.")

# Ensure the upload folder exists
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

# Load the pre-trained model (CWD-independent path + optional external download)
MODEL_PATH = os.path.join(BASE_DIR, 'model', 'plant_model.h5')
MODEL_URL = os.getenv('MODEL_URL', '').strip()
HF_TOKEN = os.getenv('HF_TOKEN', '').strip()

if not os.path.exists(MODEL_PATH) and MODEL_URL:
    print(f"Model not found at {MODEL_PATH}. Downloading from MODEL_URL...")
    os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
    headers = {}
    if HF_TOKEN:
        headers['Authorization'] = f'Bearer {HF_TOKEN}'
    with http_requests.get(MODEL_URL, headers=headers, stream=True, timeout=300) as r:
        r.raise_for_status()
        with open(MODEL_PATH, 'wb') as f:
            for chunk in r.iter_content(chunk_size=8192):
                if chunk:
                    f.write(chunk)
    print("Model downloaded successfully.")

print("Loading model...")
try:
    # Load only for inference; avoid custom optimizer/compile issues from the saved model.
    model = load_model(MODEL_PATH, compile=False)
    print("Model loaded successfully.")
    model.summary()  # Print model architecture for debugging
except Exception as e:
    print(f"Error loading model: {e}")
    raise

# Define the class labels (update this based on train_generator.class_indices from train_model.py)
class_labels = [
    'Apple___Apple_scab',
    'Apple___Black_rot',
    'Apple___Cedar_apple_rust',
    'Apple___healthy',
    'Blueberry___healthy',
    'Cherry_(including_sour)___Powdery_mildew',
    'Cherry_(including_sour)___healthy',
    'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
    'Corn_(maize)___Common_rust_',
    'Corn_(maize)___Northern_Leaf_Blight',
    'Corn_(maize)___healthy',
    'Grape___Black_rot',
    'Grape___Esca_(Black_Measles)',
    'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)',
    'Grape___healthy',
    'Orange___Haunglongbing_(Citrus_greening)',
    'Peach___Bacterial_spot',
    'Peach___healthy',
    'Pepper,_bell___Bacterial_spot',
    'Pepper,_bell___healthy',
    'Potato___Early_blight',
    'Potato___Late_blight',
    'Potato___healthy',
    'Raspberry___healthy',
    'Soybean___healthy',
    'Squash___Powdery_mildew',
    'Strawberry___Leaf_scorch',
    'Strawberry___healthy',
    'Tomato___Bacterial_spot',
    'Tomato___Early_blight',
    'Tomato___Late_blight',
    'Tomato___Leaf_Mold',
    'Tomato___Septoria_leaf_spot',
    'Tomato___Spider_mites Two-spotted_spider_mite',
    'Tomato___Target_Spot',
    'Tomato___Tomato_Yellow_Leaf_Curl_Virus',
    'Tomato___Tomato_mosaic_virus',
    'Tomato___healthy',
]


# Function to check allowed file extensions
def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


# FIX 4: Generate a unique filename to prevent concurrent uploads from overwriting each other
def unique_filename(original_filename):
    """Prepend a UUID to the secured filename so uploads never collide."""
    safe = secure_filename(original_filename)
    ext = safe.rsplit('.', 1)[1].lower() if '.' in safe else 'jpg'
    return f"{uuid.uuid4().hex}.{ext}"


# Function to preprocess the image
def preprocess_image(image_path):
    print(f"Preprocessing image: {image_path}")
    image = cv2.imread(image_path)
    if image is None:
        raise ValueError(f"Could not load image at {image_path}")
    print("Shape after loading:", image.shape)

    image = cv2.resize(image, (224, 224))
    print("Shape after resizing:", image.shape)

    image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    image = img_to_array(image)
    print("Shape after img_to_array:", image.shape)

    image = image / 255.0
    image = np.expand_dims(image, axis=0)
    print("Shape after expand_dims:", image.shape)

    return image


# Strict "No leaf is found." response message — used across all routes
NO_LEAF_MESSAGE = 'No leaf is found.'


# Local fallback: strict OpenCV heuristic to check if image looks like a leaf
def _local_leaf_heuristic(image_path):
    try:
        img = cv2.imread(image_path)
        if img is None:
            return False

        hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
        h, w = hsv.shape[:2]
        total_pixels = h * w

        green_mask  = cv2.inRange(hsv, np.array([25, 50,  40]), np.array([95,  255, 255]))
        yellow_mask = cv2.inRange(hsv, np.array([15, 50,  40]), np.array([30,  255, 255]))
        brown_mask  = cv2.inRange(hsv, np.array([0,  50,  30]), np.array([20,  255, 200]))

        combined   = cv2.bitwise_or(green_mask, cv2.bitwise_or(yellow_mask, brown_mask))
        leaf_ratio  = cv2.countNonZero(combined) / total_pixels
        green_ratio = cv2.countNonZero(green_mask) / total_pixels

        print(f"[LeafCheck-Local] Leaf-colour pixel ratio: {leaf_ratio:.2%}")
        print(f"[LeafCheck-Local] Green pixel ratio:       {green_ratio:.2%}")

        if leaf_ratio < 0.40:
            print("[LeafCheck-Local] ❌ Insufficient leaf-coloured pixels (need >= 40%).")
            return False

        gray  = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        edges = cv2.Canny(gray, 50, 150)
        edge_ratio = cv2.countNonZero(edges) / total_pixels
        print(f"[LeafCheck-Local] Edge density: {edge_ratio:.2%}")

        if edge_ratio > 0.20:
            print("[LeafCheck-Local] ❌ Too many edges — likely a complex scene, not a leaf.")
            return False

        lines    = cv2.HoughLinesP(edges, 1, np.pi / 180, threshold=80, minLineLength=50, maxLineGap=10)
        num_lines = len(lines) if lines is not None else 0
        print(f"[LeafCheck-Local] Straight lines detected: {num_lines}")

        if num_lines > 15:
            print("[LeafCheck-Local] ❌ Too many straight lines — likely a building/structure.")
            return False

        leaf_pixels_mask = combined > 0
        if cv2.countNonZero(combined) > 100:
            hue_values = hsv[:, :, 0][leaf_pixels_mask]
            hue_std    = np.std(hue_values)
            print(f"[LeafCheck-Local] Hue std-dev of leaf pixels: {hue_std:.1f}")
            if hue_std > 35:
                print("[LeafCheck-Local] ❌ Hue too variable — likely mixed objects.")
                return False

        blurred  = cv2.GaussianBlur(gray, (5, 5), 0)
        _, thresh = cv2.threshold(blurred, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
        contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

        if contours:
            largest       = max(contours, key=cv2.contourArea)
            contour_ratio = cv2.contourArea(largest) / total_pixels
            print(f"[LeafCheck-Local] Largest contour area ratio: {contour_ratio:.2%}")
            if contour_ratio < 0.10:
                print("[LeafCheck-Local] ❌ No dominant leaf-shaped contour found.")
                return False
        else:
            print("[LeafCheck-Local] ❌ No contours found at all.")
            return False

        print("[LeafCheck-Local] ✅ All checks passed — likely a leaf.")
        return True

    except Exception as e:
        print(f"[LeafCheck-Local] Heuristic error: {e}")
        return False


# FIX 5: _gemini_leaf_check now uses the shared GEMINI_BASE_URL constant
def _gemini_leaf_check(image_path):
    if not GEMINI_API_KEYS:
        print("[LeafCheck-Gemini] No Gemini API keys available.")
        return None

    try:
        img = cv2.imread(image_path)
        if img is None:
            print("[LeafCheck-Gemini] Could not read image.")
            return None
        img_small     = cv2.resize(img, (128, 128), interpolation=cv2.INTER_AREA)
        encode_params = [cv2.IMWRITE_JPEG_QUALITY, 40]
        _, buf        = cv2.imencode('.jpg', img_small, encode_params)
        image_b64     = base64.b64encode(buf.tobytes()).decode('utf-8')
        compressed_kb = len(buf.tobytes()) / 1024
        print(f"[LeafCheck-Gemini] Compressed image: 128x128, ~{compressed_kb:.1f} KB")
    except Exception as e:
        print(f"[LeafCheck-Gemini] Failed to read/compress image: {e}")
        return None

    prompt = """You are a strict binary image classifier.

Your task: determine whether this image shows a real plant leaf as the main subject.

RESPOND WITH EXACTLY ONE WORD: LEAF or NOT_LEAF

Rules:
- LEAF: A real plant leaf is clearly visible and is the main subject. Leaves can be green, yellow, brown, red, or diseased.
- NOT_LEAF: Everything else — buildings, people, animals, objects, landscapes, screenshots, drawings, food, vehicles, or any image where a leaf is NOT the clear main subject.
- If there is ANY doubt, say NOT_LEAF.
- Do NOT explain. Do NOT add extra text. Just one word."""

    for idx, api_key in enumerate(GEMINI_API_KEYS):
        try:
            # FIX 5: Use the shared GEMINI_BASE_URL instead of a hardcoded duplicate
            api_url = f"{GEMINI_BASE_URL}?key={api_key}"
            print(f"[LeafCheck-Gemini] 🔑 Trying API key {idx + 1}/{len(GEMINI_API_KEYS)}...")

            response = http_requests.post(
                api_url,
                headers={'Content-Type': 'application/json'},
                json={
                    'contents': [{
                        'parts': [
                            {'text': prompt},
                            {'inline_data': {'mime_type': 'image/jpeg', 'data': image_b64}},
                        ]
                    }]
                },
                timeout=30,
            )

            if response.status_code == 200:
                data       = response.json()
                raw_answer = data['candidates'][0]['content']['parts'][0]['text']
                answer     = re.sub(r'[^A-Za-z_]', '', raw_answer).upper()
                print(f"[LeafCheck-Gemini] AI response: '{raw_answer.strip()}' → '{answer}'")
                is_leaf = (answer == 'LEAF')
                print("[LeafCheck-Gemini]", "✅ Leaf detected." if is_leaf else "❌ Not a leaf.")
                return is_leaf

            elif response.status_code in (429, 403):
                print(f"[LeafCheck-Gemini] ⚠️  Key {idx + 1} error {response.status_code}. Trying next...")
                continue
            else:
                print(f"[LeafCheck-Gemini] ⚠️  Key {idx + 1} error {response.status_code}: {response.text}")
                continue

        except Exception as e:
            print(f"[LeafCheck-Gemini] ⚠️  Key {idx + 1} exception: {e}. Trying next...")
            continue

    print("[LeafCheck-Gemini] ❌ All Gemini API keys exhausted.")
    return None


def is_leaf_image(image_path):
    # --- Layer 1: OpenRouter (if available) ---
    if OPENROUTER_API_KEY:
        print("[LeafCheck] Using OpenRouter AI for validation...")
        try:
            with open(image_path, 'rb') as f:
                image_bytes = f.read()
            image_b64 = base64.b64encode(image_bytes).decode('utf-8')
        except Exception as e:
            print(f"[LeafCheck] Failed to read image: {e}")
            return False

        ext       = os.path.splitext(image_path)[1].lower()
        mime_map  = {'.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png'}
        mime_type = mime_map.get(ext, 'image/jpeg')

        prompt = """You are a strict binary image classifier.

Your task is to determine whether the given image contains a real plant leaf.

RESPOND WITH EXACTLY ONE WORD: LEAF or NOT_LEAF

Rules:
- LEAF: A real plant leaf is clearly visible and is the main subject.
- NOT_LEAF: Everything else.
- If there is ANY doubt, say NOT_LEAF."""

        payload = {
            'model': 'google/gemini-2.0-flash-001',
            'messages': [{
                'role': 'user',
                'content': [
                    {'type': 'text',      'text': prompt},
                    {'type': 'image_url', 'image_url': {'url': f'data:{mime_type};base64,{image_b64}'}},
                ],
            }],
            'max_tokens': 10,
            'temperature': 0,
        }

        try:
            print("[LeafCheck] Sending image to OpenRouter...")
            response = http_requests.post(
                'https://openrouter.ai/api/v1/chat/completions',
                headers={
                    'Authorization':  f'Bearer {OPENROUTER_API_KEY}',
                    'Content-Type':   'application/json',
                    'HTTP-Referer':   'http://localhost:5000',
                    'X-Title':        'Plant Disease Detection',
                },
                json=payload,
                timeout=30,
            )

            if response.status_code == 200:
                data       = response.json()
                raw_answer = data.get('choices', [{}])[0].get('message', {}).get('content', '')
                answer     = re.sub(r'[^A-Za-z_]', '', raw_answer).upper()
                print(f"[LeafCheck] OpenRouter response: '{raw_answer.strip()}' → '{answer}'")
                is_leaf = (answer == 'LEAF')
                print("[LeafCheck]", "✅ Accepted." if is_leaf else "❌ Rejected — not a leaf.")
                return is_leaf
            else:
                print(f"[LeafCheck] ⚠️  OpenRouter error {response.status_code}. Trying Gemini...")
        except Exception as e:
            print(f"[LeafCheck] ⚠️  OpenRouter exception: {e}. Trying Gemini...")

    # --- Layer 2: Gemini vision ---
    print("[LeafCheck] Trying Gemini vision model for leaf validation...")
    gemini_result = _gemini_leaf_check(image_path)
    if gemini_result is not None:
        return gemini_result

    # --- Layer 3: Strict local heuristic (last resort) ---
    print("[LeafCheck] All AI checks unavailable — using strict local heuristic...")
    return _local_leaf_heuristic(image_path)


def predict_disease(image_path):
    try:
        image      = preprocess_image(image_path)
        print("Making prediction...")
        prediction = model.predict(image)
        print("Prediction shape:", prediction.shape)

        predicted_class = np.argmax(prediction, axis=1)[0]
        confidence      = float(prediction[0][predicted_class])
        print(f"Predicted class index: {predicted_class}, confidence: {confidence}")

        predicted_label = class_labels[predicted_class]
        print(f"Predicted label: {predicted_label}")

        is_healthy   = 'healthy' in predicted_label.lower()
        disease_name = predicted_label if not is_healthy else 'No disease'
        return disease_name, is_healthy, confidence
    except Exception as e:
        print(f"Error during prediction: {e}")
        raise


def get_gemini_treatment(disease, status):
    """Call Gemini API with automatic key rotation on quota exhaustion."""
    if not GEMINI_API_KEYS:
        print("No API keys available, using fallback advice.")
        return get_fallback_advice(disease)

    prompt = f"""Act as an expert agronomist. The plant has been diagnosed with \"{disease}\" (Status: {status}).
Provide your response in exactly two sections:

TREATMENT:
[Provide 2-3 sentences of immediate treatment recommendations including organic and chemical remedies]

PREVENTION:
[Provide 2-3 sentences of prevention tips to avoid this disease in the future]

Keep it concise, practical and farmer-friendly."""

    for idx, api_key in enumerate(GEMINI_API_KEYS):
        try:
            api_url = f"{GEMINI_BASE_URL}?key={api_key}"
            print(f"🔑 Trying API key {idx + 1}/{len(GEMINI_API_KEYS)}...")

            response = http_requests.post(
                api_url,
                headers={'Content-Type': 'application/json'},
                json={'contents': [{'parts': [{'text': prompt}]}]},
                timeout=30,
            )

            if response.status_code == 200:
                data     = response.json()
                raw_text = data['candidates'][0]['content']['parts'][0]['text']
                print(f"✅ API key {idx + 1} succeeded!")

                treatment  = ''
                prevention = ''

                if 'TREATMENT:' in raw_text and 'PREVENTION:' in raw_text:
                    parts      = raw_text.split('PREVENTION:')
                    treatment  = parts[0].replace('TREATMENT:', '').strip()
                    prevention = parts[1].strip() if len(parts) > 1 else ''
                else:
                    treatment  = raw_text.strip()
                    prevention = 'Practice crop rotation and maintain proper hygiene in your fields.'

                return treatment, prevention

            elif response.status_code in (429, 403):
                print(f"⚠️  API key {idx + 1} error {response.status_code}. Trying next key...")
                continue
            else:
                print(f"⚠️  API key {idx + 1} error {response.status_code}. Trying next key...")
                continue

        except Exception as e:
            print(f"⚠️  API key {idx + 1} exception: {e}. Trying next key...")
            continue

    print("❌ All API keys exhausted! Using fallback advice.")
    return get_fallback_advice(disease)


def get_fallback_advice(disease):
    treatment  = (f"Consult a local agricultural expert for treatment of {disease}. "
                  "Remove and destroy affected plant parts. "
                  "Apply appropriate fungicide or pesticide as recommended.")
    prevention = ("Practice crop rotation, use disease-resistant varieties, maintain proper spacing "
                  "between plants, and ensure good air circulation. "
                  "Avoid overhead watering and remove plant debris promptly.")
    return treatment, prevention


# ──────────────────────────────────────────────
# Home route (template-based)
# ──────────────────────────────────────────────
@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST':
        if 'file' not in request.files:
            return render_template('index.html', error='No file part', gemini_keys=GEMINI_API_KEYS)

        file = request.files['file']

        if file.filename == '':
            return render_template('index.html', error='No file selected', gemini_keys=GEMINI_API_KEYS)

        if file and allowed_file(file.filename):
            try:
                # FIX 4: Use unique filename to avoid overwriting concurrent uploads
                filename  = unique_filename(file.filename)
                file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                file.save(file_path)
                print(f"File saved to: {file_path}")

                if not is_leaf_image(file_path):
                    return render_template('index.html', error=NO_LEAF_MESSAGE, gemini_keys=GEMINI_API_KEYS)

                disease_name, is_healthy, _confidence = predict_disease(file_path)
                health_status = 'Healthy' if is_healthy else 'Diseased'

                # FIX 3: Call get_gemini_treatment so the template can display it
                treatment, prevention = get_gemini_treatment(disease_name, health_status)

                # FIX 1: Build a proper web-accessible URL (not a raw filesystem path)
                image_url = f'/{file_path}'

                return render_template(
                    'index.html',
                    image_url=image_url,
                    disease=disease_name,
                    health_status=health_status,
                    treatment=treatment,
                    prevention=prevention,
                    gemini_keys=GEMINI_API_KEYS,
                )
            except Exception as e:
                return render_template('index.html',
                                       error=f'Error processing image: {str(e)}',
                                       gemini_keys=GEMINI_API_KEYS)
        else:
            return render_template('index.html',
                                   error='Invalid file format. Please upload a PNG, JPG, or JPEG file.',
                                   gemini_keys=GEMINI_API_KEYS)

    return render_template('index.html', gemini_keys=GEMINI_API_KEYS)


# ──────────────────────────────────────────────
# Health-check endpoint for Render / Railway
# ──────────────────────────────────────────────
@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
    }), 200


# ──────────────────────────────────────────────
# API route for React frontend (returns JSON)
# ──────────────────────────────────────────────
@app.route('/api/detect', methods=['POST'])
def api_detect():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400

    if not file or not allowed_file(file.filename):
        return jsonify({'error': 'Invalid file format. Please upload a PNG, JPG, or JPEG file.'}), 400

    file_path = None
    try:
        # FIX 4: Use unique filename to avoid overwriting concurrent uploads
        filename  = unique_filename(file.filename)
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file_path)
        print(f"[API] File saved to: {file_path}")

        if not is_leaf_image(file_path):
            return jsonify({'error': NO_LEAF_MESSAGE}), 400

        disease_name, is_healthy, confidence = predict_disease(file_path)
        health_status = 'Healthy' if is_healthy else 'Diseased'

        treatment, prevention = get_gemini_treatment(disease_name, health_status)

        # FIX 2: Include health_status in the JSON response
        return jsonify({
            'disease':       disease_name,
            'health_status': health_status,
            'confidence':    confidence,
            'treatment':     treatment,
            'prevention':    prevention,
        })
    except Exception as e:
        print(f"[API] Error: {e}")
        return jsonify({'error': f'Error processing image: {str(e)}'}), 500
    finally:
        # Clean up temporary uploaded image to prevent disk accumulation
        if file_path and os.path.exists(file_path):
            try:
                os.remove(file_path)
            except OSError:
                pass


# Run the app
if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('FLASK_DEBUG', 'false').lower() == 'true'
    app.run(host='0.0.0.0', port=port, debug=debug)