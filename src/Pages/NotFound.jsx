import { useNavigate } from "react-router-dom";
import { LuArrowLeft, LuLayers } from "react-icons/lu";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg text-text-primary flex flex-col items-center justify-center px-4 pt-24 pb-16 text-center">
      <title>Page Not Found | Nilesh Kumar</title>
      <span className="text-xs font-mono uppercase tracking-widest text-accent mb-2">404</span>
      <h1 className="text-3xl sm:text-4xl font-bold mb-3">Page Not Found</h1>
      <p className="text-sm text-text-secondary max-w-md mb-8">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="bg-accent text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-accent-hover transition-colors cursor-pointer inline-flex items-center gap-2"
        >
          <LuArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
        <button
          type="button"
          onClick={() => navigate("/projects")}
          className="bg-card-bg border border-border-custom text-text-primary hover:border-accent hover:text-accent px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-2"
        >
          <LuLayers className="w-4 h-4" />
          <span>Browse Projects</span>
        </button>
      </div>
    </div>
  );
}
