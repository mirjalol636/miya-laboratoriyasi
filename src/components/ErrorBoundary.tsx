import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Kognitiv tizimda kutilmagan xatolik:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleGoHome = () => {
    window.location.href = '/';
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 bg-neuro-grid">
          <div className="glass-card max-w-lg w-full p-8 rounded-3xl border border-rose-500/30 text-center shadow-2xl glow-rose">
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <h2 className="text-2xl font-extrabold text-white mb-2">
              Kutilmagan xatolik yuz berdi
            </h2>
            <p className="text-sm text-slate-300 mb-6 leading-relaxed">
              Miya Laboratoriyasi tizimida vaqtinchalik uzilish kuzatildi. Xavotir olmang, sizning barcha saqlangan natijalaringiz va profilingiz xavfsiz holatda.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={this.handleReload}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold flex items-center justify-center gap-2 transition-colors shadow-lg"
              >
                <RefreshCw className="w-4 h-4" />
                Sahifani yangilash
              </button>
              <button
                onClick={this.handleGoHome}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold flex items-center justify-center gap-2 border border-purple-500/20 transition-colors"
              >
                <Home className="w-4 h-4" />
                Bosh sahifaga qaytish
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
