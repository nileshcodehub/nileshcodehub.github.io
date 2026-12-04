import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Route render error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[70vh] bg-bg text-text-primary flex flex-col items-center justify-center p-6 pt-24 text-center">
          <h2 className="text-2xl font-bold mb-2">Something went wrong</h2>
          <p className="text-sm text-text-secondary mb-6 max-w-md">
            This view failed to load. Please reload the page or return home.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-accent text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
            >
              Reload Page
            </button>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                window.location.assign("/");
              }}
              className="bg-card-bg border border-border-custom text-text-primary px-5 py-2.5 rounded-full text-sm font-semibold hover:border-accent transition-colors cursor-pointer"
            >
              Go Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
