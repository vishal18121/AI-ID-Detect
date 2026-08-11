import { useState } from "react";
import { useDropzone } from "react-dropzone";

type Props = {
  onFileSelect: (file: File) => void;
};

function UploadBox({ onFileSelect }: Props) {
  const [preview, setPreview] = useState<string | null>(null);

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } =
    useDropzone({
      multiple: false,

      accept: {
        "image/*": [".jpg", ".jpeg", ".png"],
        "application/pdf": [".pdf"],
      },

      onDrop: (files) => {
        if (files.length > 0) {
          const selectedFile = files[0];

          onFileSelect(selectedFile);

          // Create preview only for images
          if (selectedFile.type.startsWith("image/")) {
            const previewUrl = URL.createObjectURL(selectedFile);
            setPreview(previewUrl);
          } else {
            setPreview(null);
          }
        }
      },
    });

  const selectedFile = acceptedFiles[0];

  return (
    <div
      {...getRootProps()}
      className={`relative group cursor-pointer overflow-hidden rounded-3xl border-2 border-dashed p-8 text-center transition-all duration-500 ${
        isDragActive
          ? "border-cyan-400 bg-cyan-400/10 scale-[1.02] shadow-[0_0_35px_rgba(34,211,238,0.25)]"
          : "border-blue-400/50 bg-slate-900 hover:border-blue-400 hover:bg-slate-800 hover:shadow-[0_0_30px_rgba(59,130,246,0.18)]"
      }`}
    >
      <input {...getInputProps()} />

      {/* Animated background glow */}
      <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition-all duration-700 group-hover:bg-blue-500/20" />

      <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl transition-all duration-700 group-hover:bg-purple-500/20" />

      <div className="relative z-10">

        {/* Upload Icon */}
        <div
          className={`mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-4xl transition-all duration-500 ${
            isDragActive
              ? "scale-110 rotate-3"
              : "group-hover:scale-110 group-hover:-translate-y-1"
          }`}
        >
          {isDragActive ? "📥" : "📄"}
        </div>

        {/* Heading */}
        <h2 className="mt-6 text-2xl font-bold text-white">
          {isDragActive
            ? "Drop your document here"
            : "Upload Identity Document"}
        </h2>

        {/* Description */}
        <p className="mt-3 text-slate-400">
          {isDragActive
            ? "Release to upload and analyze"
            : "Drag & drop your document here"}
        </p>

        {/* Browse Button */}
        <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 group-hover:bg-blue-500 group-hover:shadow-blue-500/30">
          📁 Browse Files
        </div>

        {/* Supported formats */}
        <p className="mt-5 text-xs tracking-wider text-slate-500">
          SUPPORTED: JPG • JPEG • PNG • PDF
        </p>

        {/* Selected File */}
        {selectedFile && (
          <div className="mt-7 animate-[fadeIn_0.5s_ease-out] rounded-2xl border border-green-400/20 bg-green-500/10 p-4">

            {preview && (
              <img
                src={preview}
                alt="Document preview"
                className="mx-auto mb-4 max-h-40 rounded-xl object-contain shadow-lg"
              />
            )}

            <div className="flex items-center justify-center gap-3">
              <span className="text-green-400 text-xl">
                ✓
              </span>

              <div className="text-left">
                <p className="text-sm font-semibold text-green-400">
                  Document Selected
                </p>

                <p className="max-w-[280px] truncate text-xs text-slate-400">
                  {selectedFile.name}
                </p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default UploadBox;