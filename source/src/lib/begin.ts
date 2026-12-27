import { useEffect, useRef } from "react";
import { useUi } from "@/lib/ui-store";

/** Reached by pressing "next": the lesson starts by itself, without another press. */
export function useBegin(start: () => void) {
  const go = useRef(start);
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!useUi.getState().begin) return;
      useUi.setState({ begin: false });
      go.current();
    });
    return () => clearTimeout(timer);
  }, []);
}
