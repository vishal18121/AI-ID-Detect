# AI-ID Detect
### AI-Based Identity Document Forgery and Manipulation Detection System

AI-ID Detect is an AI-powered identity document analysis system designed to identify potential signs of document forgery, digital manipulation, and AI-generated identity documents.

The platform combines a React-based frontend, Node.js backend, and Python-based AI inference service to provide an integrated document analysis workflow.

The system is intended to support the analysis of identity documents such as Aadhaar cards, passports, PAN cards, and driving licences.

---

## 1. Overview

AI-ID Detect provides a centralized platform for uploading and analyzing identity document images using an AI-based detection system.

### Core Capabilities

- Identity document image upload.
- AI-based document analysis.
- Detection of potential document manipulation.
- Analysis of potentially AI-generated identity documents.
- Backend API integration.
- Python-based AI inference service.
- Prediction result processing.
- Web-based user interface.
- Modular frontend, backend, and AI service architecture.

---

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| AI Service | Python, FastAPI |
| Machine Learning | TensorFlow/Keras, PyTorch components |
| Image Processing | Pillow, OpenCV |
| Model Artifacts | `.keras`, `.pkl` |
| API Communication | HTTP / REST API |
| Development Environment | Visual Studio Code |
| Version Control | Git, GitHub |

*Note: The exact model architecture, training framework, and dependency versions should be verified against the final source code.*

---

## 3. System Architecture

The intended system architecture separates the frontend, application backend, and AI inference service.

```text
                  Users
                    |
                    v
             React Frontend
              Vite + Tailwind
                    |
                    v
             Node.js Backend
               Express API
                    |
                    v
             Python AI Service
                 FastAPI
                    |
                    v
             Document Predictor
                    |
                    v
             Trained Model Files
                    |
                    v
             Prediction Result
                    |
                    v
              User Interface
```

### Component Responsibilities

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | React + Vite | User interface and document upload |
| Backend | Node.js + Express | Application API and request handling |
| AI Service | Python + FastAPI | Document analysis and inference |
| Predictor | Python | Loads and executes document prediction |
| Model Artifacts | Keras / Pickle | Stores trained model artifacts |
| Repository | GitHub | Source code management |

**Integration status:** The frontend, Node.js backend, and FastAPI service have been started independently during development. Complete end-to-end integration and successful prediction through the frontend remain to be verified.

---

## 4. Project Structure

```text
AI-ID-Detect/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── assets/
│   │   └── ...
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── server.js
│   └── package.json
│
├── ai-model/
│   ├── dataset/
│   ├── model/
│   │   ├── detector.py
│   │   └── predictor.py
│   ├── templates/
│   ├── uploads/
│   ├── app.py
│   ├── train.py
│   ├── train_forensic.py
│   ├── evaluate_model.py
│   ├── test_model.py
│   ├── forensic_model.pkl
│   ├── id_forgery_model.keras
│   └── requirements.txt
│
├── README.md
└── .gitignore
```

*The structure above is based on the project files identified during development. Verify the actual folder contents before publishing.*

---

## 5. Local Development

### Prerequisites

- Node.js
- npm
- Python 3
- pip
- Git
- Visual Studio Code

### Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd AI-ID-Detect
```

### Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

### Backend Setup

Open another terminal:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the backend:

```bash
npm run dev
```

Backend:

```text
http://localhost:5000
```

### AI Service Setup

Open another terminal:

```bash
cd ai-model
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI service:

```bash
uvicorn app:app --reload --port 8000
```

AI Service:

```text
http://127.0.0.1:8000
```

API Documentation:

```text
http://127.0.0.1:8000/docs
```

---

## 6. API Overview

The Python FastAPI service currently exposes the following endpoints:

| Method | Endpoint | Responsibility |
|---|---|---|
| GET | `/` | Check whether the AI service is running |
| POST | `/analyze` | Upload and analyze an identity document |

### Document Analysis Workflow

The `/analyze` endpoint accepts an uploaded document image.

The service:

1. Receives the uploaded image.
2. Saves the image in the uploads directory.
3. Passes the image path to `predict_document()`.
4. Processes the prediction.
5. Returns the prediction result.

The prediction function is imported from:

```python
from model.predictor import predict_document
```

---

## 7. Model Development and Processing

The AI component is responsible for analyzing uploaded identity document images.

### Model-Related Files

| File | Purpose |
|---|---|
| `train.py` | Model training workflow |
| `train_forensic.py` | Forensic model training workflow |
| `predictor.py` | Document prediction interface |
| `detector.py` | Detection-related model component |
| `evaluate_model.py` | Model evaluation workflow |
| `test_model.py` | Model testing workflow |
| `id_forgery_model.keras` | Keras model artifact |
| `forensic_model.pkl` | Serialized Python model artifact |

### General Processing Workflow

```text
Identity Document Image
          |
          v
     Image Upload
          |
          v
    Image Processing
          |
          v
    Model Prediction
          |
          v
    Result Generation
          |
          v
     Display Result
```

*The exact preprocessing pipeline, model architecture, training configuration, and evaluation metrics must be documented after verification of the training and prediction source files.*

---

## 8. Testing and Validation

Testing focuses on verifying the individual components and their integration.

### Testing Areas

| Testing Area | Purpose |
|---|---|
| Frontend Testing | Verify upload interface and user interactions |
| Backend Testing | Verify API request handling |
| AI Service Testing | Verify FastAPI startup and endpoints |
| Model Testing | Verify prediction functionality |
| Integration Testing | Verify communication between application components |
| Error Handling | Handle invalid uploads and processing failures |

### Current Development Status

- Frontend development: Implemented.
- Node.js backend: Starts independently.
- FastAPI service: Starts independently.
- Model artifacts: Present in the project.
- End-to-end prediction workflow: Requires further integration and validation.

---

## 9. Security Considerations

Identity documents contain sensitive personal information. Therefore, the system should follow appropriate security practices.

Important considerations:

- Validate uploaded file types.
- Restrict file size.
- Use secure API communication.
- Avoid storing identity documents unnecessarily.
- Protect uploaded documents from unauthorized access.
- Never expose sensitive information in application logs.
- Keep environment variables and credentials outside the repository.
- Implement appropriate access control.

---

## 10. Future Improvements

Potential future enhancements include:

- Improved document forgery detection.
- Detection of AI-generated identity documents.
- Model quantization and optimization.
- Mobile-friendly inference using TensorFlow Lite, if compatible with the final model.
- Improved prediction accuracy and evaluation.
- Secure cloud-based model deployment.
- Better error handling and API integration.
- Performance optimization for large document images.
- Extended identity document format support.

---

## 11. Repository and Contribution

Repository:

YOUR_GITHUB_REPOSITORY_URL

For development:

1. Clone the repository.
2. Create a separate feature branch.
3. Implement the required changes.
4. Test the affected components.
5. Verify the application build.
6. Submit changes through a pull request.

Never commit API credentials, environment files, private identity documents, or sensitive datasets.

---

## 12. License and Usage

This project is developed for academic and research purposes.

The system is intended to assist in identifying potentially manipulated or AI-generated identity documents. Its predictions should not be treated as definitive proof of document fraud without appropriate verification.

**AI-ID Detect — Towards Smarter Identity Document Verification.**