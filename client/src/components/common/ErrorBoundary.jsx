import React from 'react';
import { Link } from 'react-router-dom';
import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-ice flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-card bg-white border border-sky/30 shadow-blue-lg p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-ice text-royal flex items-center justify-center mx-auto">
              <FiAlertTriangle className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-heading font-bold text-navy">Something went wrong</h1>
            <p className="text-sm text-brand-text">
              An unexpected error occurred while rendering this view. Please reload the page or return home.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-primary"
              >
                <FiRefreshCw className="w-4 h-4" />
                <span>Reload</span>
              </button>
              <Link to="/" onClick={() => this.setState({ hasError: false })} className="btn-outline">
                Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
