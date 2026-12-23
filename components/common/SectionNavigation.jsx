
import React, { useEffect, useRef, useState } from "react";

export default function SectionNavigation({
  items = [],
  topOffset = 80,
}) {
  const [activeId, setActiveId] = useState(items[0]?.id || "");
  const navRef = useRef(null);
  const itemRefs = useRef({});

  useEffect(() => {
    if (!items.length) return;

    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleSections.length) {
          setActiveId(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: `-${topOffset + 20}px 0px -65% 0px`,
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [items, topOffset]);

  useEffect(() => {
    const nav = navRef.current;
    const activeItem = itemRefs.current[activeId];

    if (!nav || !activeItem) return;

    const navRect = nav.getBoundingClientRect();
    const itemRect = activeItem.getBoundingClientRect();

    const itemCenter =
      itemRect.left - navRect.left + itemRect.width / 2;

    const targetScroll =
      nav.scrollLeft + itemCenter - nav.clientWidth / 2;

    nav.scrollTo({
      left: Math.max(0, targetScroll),
      behavior: "smooth",
    });
  }, [activeId]);

  if (!items.length) return null;

  return (
    <nav
      aria-label="Навигация по разделам"
      className="sticky z-40 border-y border-gray-200 bg-white/95 shadow-sm backdrop-blur-md"
      style={{ top: `${topOffset}px` }}
    >
      <div className="mx-auto flex max-w-7xl items-center px-3 sm:px-6">
        <div className="hidden shrink-0 pr-4 text-xs font-semibold uppercase tracking-wide text-gray-400 lg:block">
          Разделы
        </div>

        <div
          ref={navRef}
          className="section-navigation-scroll flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-2"
        >
          {items.map((item, index) => {
            const isActive = activeId === item.id;

            return (
              <a
                key={item.id}
                ref={(element) => {
                  itemRefs.current[item.id] = element;
                }}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={[
                  "flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition sm:text-sm",
                  isActive
                    ? "bg-red-50 text-red-600 ring-1 ring-red-200"
                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-900",
                ].join(" ")}
              >
                <span
                  className={[
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition",
                    isActive
                      ? "bg-red-600 text-white"
                      : "bg-gray-100 text-gray-500",
                  ].join(" ")}
                >
                  {index + 1}
                </span>

                {item.title}
              </a>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .section-navigation-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
          scroll-behavior: smooth;
        }

        .section-navigation-scroll::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </nav>
  );
}
