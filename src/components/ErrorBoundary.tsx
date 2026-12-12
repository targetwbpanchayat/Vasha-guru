import React from "react";
import { RotateCcw } from "lucide-react";

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || "অপ্রত্যাশিত ত্রুটি ঘটেছে।",
    };
  }

  componentDidCatch(error: Error) {
    console.error("App ErrorBoundary caught:", error);
  }

  handleRecover = () => {
    this.setState({ hasError: false, errorMessage: "" });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F6F7FB] flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-4 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 font-bengali">
              একটি সাময়িক সমস্যা হয়েছে
            </h2>
            <p className="text-sm text-slate-600 font-bengali">
              চিন্তা করবেন না, আপনার শেখার অগ্রগতি ও বুকমার্ক নিরাপদ আছে। নিচের বোতামে ক্লিক করে আবার শুরু করুন।
            </p>
            <button
              type="button"
              onClick={this.handleRecover}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-xl transition-colors font-bengali"
            >
              <RotateCcw className="w-4 h-4" />
              পুনরায় চালু করুন
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
