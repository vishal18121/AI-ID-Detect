import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center">

        <h1 className="text-5xl font-bold text-blue-600">
          AI-ID Detect
        </h1>

        <p className="mt-5 text-gray-600 text-lg">
          AI Powered Identity Document Detection System
        </p>

        <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 rounded-xl">
          Upload Document
        </button>

      </div>
    </>
  );
}

export default Home;