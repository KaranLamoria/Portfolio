"use client";

import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[], offset = 140): string {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      if (window.scrollY < 180) {
        setActiveId("");
        return;
      }

      let current = "";
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.offsetTop;
        const height = element.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          current = id;
          break;
        }
      }

      if (!current && sectionIds.length > 0) {
        const lastId = sectionIds[sectionIds.length - 1];
        const lastEl = document.getElementById(lastId);
        if (lastEl && window.innerHeight + window.scrollY >= document.body.offsetHeight - 80) {
          current = lastId;
        }
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionIds, offset]);

  return activeId;
}
