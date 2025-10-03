// usePersistedLayout.ts
import { useMarketStore } from "@/store/market";
import { useEffect, useState } from "react";
import { Layout, Layouts } from "react-grid-layout";

export function usePersistedLayout(defaultLayouts: Layouts) {
  const [layouts, setLayouts] = useState<Layouts>(defaultLayouts);
  const { isDragMode, setIsDragMode } = useMarketStore();

  useEffect(() => {
    const savedLayouts = localStorage.getItem("tradesLayout");
    const savedMode = localStorage.getItem("tradesDragMode");
    if (savedLayouts && savedMode === "true") {
      try {
        const parsed = JSON.parse(savedLayouts) as Layouts;
        setLayouts(parsed);
        setIsDragMode(true);
      } catch {
        localStorage.removeItem("tradesLayout");
        localStorage.removeItem("tradesDragMode");
      }
    }
  }, []);

  // 👇 Listen for screen resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1280) {
        // below xl breakpoint
        if (isDragMode) {
          // turn off drag mode when shrinking below xl
          reset();
        }
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isDragMode]); // re-run if drag mode changes

  const updateLayouts = (allLayouts: Layouts) => {
    const validated: Layouts = {};

    Object.keys(allLayouts).forEach((bp) => {
      validated[bp] = allLayouts[bp]!.map((item: Layout) => ({
        ...item,
        w: Math.max(item.w, item.minW ?? 2),
        h: Math.max(item.h, item.minH ?? 2),
        x: Math.max(item.x, 0),
        y: Math.max(item.y, 0),
      }));
    });

    setLayouts(validated);
    localStorage.setItem("tradesLayout", JSON.stringify(validated));
    localStorage.setItem("tradesDragMode", "true");
  };

  const enableDragMode = () => {
    // only allow enabling on XL+
    if (window.innerWidth >= 1280) {
      setIsDragMode(true);
      setLayouts(defaultLayouts);
      localStorage.setItem("tradesDragMode", "true");
    }
  };

  const reset = () => {
    setIsDragMode(false);
    setLayouts(defaultLayouts);
    localStorage.removeItem("tradesLayout");
    localStorage.removeItem("tradesDragMode");
  };

  return { layouts, isDragMode, updateLayouts, enableDragMode, reset };
}
