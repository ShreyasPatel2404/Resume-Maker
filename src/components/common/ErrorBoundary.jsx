/**
 * ErrorBoundary.jsx
 *
 * React error boundary component to catch and display errors in child components.
 *
 * Data Flow:
 * - Wraps children and displays a fallback UI if an error is caught.
 */
import React from 'react';

/**
 * ErrorBoundary component
 * Catches errors in child components and displays a fallback UI.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props){
    super(props);
    this.state = { hasError: false };
  }
  /**
   * Updates state when an error is caught.
   */
  static getDerivedStateFromError(){
    return { hasError: true };
  }
  /**
   * Logs error details for debugging.
   */
  componentDidCatch(err, info){
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught error', err, info);
  }
  /**
   * Renders fallback UI or children.
   */
  render(){
    if (this.state.hasError) {
      return <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded">Something went wrong.</div>;
    }
    return this.props.children;
  }
}
