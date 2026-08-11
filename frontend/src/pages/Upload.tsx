import { useState } from "react";
import { analyzeDocument } from "../services/api";
import ResultCard from "../components/ResultCard";
import UploadBox from "../components/UploadBox";

type Prediction = {
  status: string;
  confidence: number;
  reason: string;
};

function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<Prediction | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a document");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const data = await analyzeDocument(file);

      console.log("AI Result:", data);

      setResult({
        status: data.status,
        confidence: Number(data.confidence),
        reason: data.reason,
      });
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Analysis failed. Check the FastAPI terminal for the error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">

      {/* Main Container */}
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-[600px]">

        {/* Heading */}
        <h1 className="text-5xl font-bold text-center text-blue-600">
          🤖 AI-ID Detect
        </h1>

        <p className="text-center text-gray-500 mt-3 text-lg">
          AI Powered Identity Document Detection System
        </p>

        {/* Upload Box */}
        <div className="mt-8">
          <UploadBox
            onFileSelect={(selectedFile) => {
              setFile(selectedFile);
              setResult(null);
            }}
          />
        </div>

        {/* Selected File */}
        {file && (
          <p className="text-center text-gray-600 mt-4">
            Selected:{" "}
            <span className="font-semibold">
              {file.name}
            </span>
          </p>
        )}

        {/* Analyze Button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className="w-full mt-8 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 transition-all duration-300 text-white py-4 rounded-xl font-semibold text-lg shadow-lg"
        >
          {loading ? "Analyzing..." : "🚀 Upload & Analyze"}
        </button>

        {/* Result */}
        {result && (
          <div className="mt-8">
            <ResultCard
              status={result.status}
              confidence={result.confidence}
              reason={result.reason}
            />
          </div>
        )}

      </div>

      {/* Footer */}
      <footer className="mt-6 text-center">
        <p className="text-sm text-gray-400">
          © 2026 AI-ID Detect
        </p>

        <p className="text-sm text-gray-500 mt-1">
          Developed by{" "}
          <span className="font-semibold text-blue-500">
            Vishal Choudhary
          </span>
        </p>
      </footer>

    </div>
  );
}

export default Upload;