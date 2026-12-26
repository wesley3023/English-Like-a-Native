import { Component, type ReactNode } from "react";

/** If something breaks, say so instead of showing an empty page. */
export class Crash extends Component<{ children: ReactNode }, { broken: boolean }> {
  state = { broken: false };

  static getDerivedStateFromError() {
    return { broken: true };
  }

  render() {
    if (!this.state.broken) return this.props.children;
    return (
      <main role="alert" className="mx-auto max-w-md p-6 text-base">
        <h1 className="text-xl font-semibold">畫面出了問題</h1>
        <p className="mt-2">重新整理這一頁再試一次。之前存好的進度還在。</p>
      </main>
    );
  }
}
