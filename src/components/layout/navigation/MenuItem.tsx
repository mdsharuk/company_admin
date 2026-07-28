"use client";

import Link from "next/link";
import React, { useRef, useState, useEffect } from "react";
import { ChevronDown, ChevronRight, Circle, LayoutGrid } from "lucide-react";
import { Tooltip } from "antd";
import { iconMap } from "./iconMap";
import { getChildIcon } from "./childIconMap";
import { isActiveUrl } from "./helpers";
import type { MenuItem as MenuItemType } from "./types";

interface MenuItemProps {
  item: MenuItemType;
  level?: number;
  pathname: string;
  collapsed: boolean;
  expanded: boolean;
  onToggle: (id: string) => void;
  onClose?: () => void;
}

export function MenuItem({
  item,
  level = 0,
  pathname,
  collapsed,
  expanded,
  onToggle,
  onClose,
}: MenuItemProps) {
  const hasChildren = !!item.children?.length;
  const active = isActiveUrl(pathname, item.url);
  const submenuRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  // Measure content height for animation
  useEffect(() => {
    if (submenuRef.current) {
      setContentHeight(submenuRef.current.scrollHeight);
    }
  }, [expanded, item.children]);

  // Determine CSS classes based on active state
  const itemClass = active ? "bg-[#0B3A5D]/10 font-semibold" : "hover:bg-slate-50";
  const itemStyle = active ? { color: "#0B3A5D" } : { color: "#1F2937" };

  // Icon color classes
  const iconColor = active ? "text-[#0B3A5D]" : "text-slate-500";

  // Render the icon for level 0 items
  const renderIcon = (iconName: string | undefined, size: number = 16) => {
    if (iconName && iconMap[iconName]) {
      return React.createElement(iconMap[iconName], {
        size,
        className: `shrink-0 ${iconColor}`,
      });
    }
    return <LayoutGrid size={size} className={`shrink-0 ${iconColor}`} />;
  };

  // Render child item icon (smaller, with title-based fallback, then dot)
  const renderChildIcon = (iconName: string | undefined) => {
    if (iconName && iconMap[iconName]) {
      return React.createElement(iconMap[iconName], {
        size: 14,
        className: `shrink-0 ${iconColor}`,
      });
    }
    const fallback = getChildIcon(item.title, item.url);
    if (fallback) {
      return React.createElement(fallback, {
        size: 14,
        className: `shrink-0 ${iconColor}`,
      });
    }
    return (
      <span
        className={`h-2 w-2 shrink-0 rounded-full ${
          active ? "bg-[#0B3A5D]" : "bg-slate-300"
        }`}
      />
    );
  };

  // Collapsed mode - icon only with tooltip
  if (collapsed && level === 0) {
    const menuButton = (
      <button
        onClick={() => hasChildren && onToggle(item.id)}
        className={`group flex w-full items-center justify-center rounded-lg p-2.5 transition-all duration-200 cursor-pointer ${itemClass}`}
        style={itemStyle}
      >
        {renderIcon(item.icon)}
      </button>
    );

    return (
      <div key={item.id} className="relative">
        <Tooltip title={item.title} placement="right" arrow={false}>
          {hasChildren ? (
            menuButton
          ) : (
            <Link
              href={item.url || "#"}
              onClick={onClose}
              className={`group flex w-full items-center justify-center rounded-lg p-2.5 transition-all duration-200 cursor-pointer ${itemClass}`}
              style={itemStyle}
            >
              {renderIcon(item.icon)}
            </Link>
          )}
        </Tooltip>

        {/* Collapsed submenu dropdown */}
        {hasChildren && (
          <div
            className="absolute left-full top-0 ml-2 w-48 rounded-lg bg-white shadow-lg border border-slate-100 py-1 z-50"
            style={{
              opacity: expanded ? 1 : 0,
              transform: expanded
                ? "translateX(0) scale(1)"
                : "translateX(-8px) scale(0.95)",
              pointerEvents: expanded ? "auto" : "none",
              transition:
                "opacity 0.25s cubic-bezier(0.25, 1, 0.35, 1), transform 0.25s cubic-bezier(0.25, 1, 0.35, 1)",
            }}
          >
            {item.children?.map((child) => {
              const childActive = isActiveUrl(pathname, child.url);
              const childHasChildren = !!child.children?.length;
              const childIconComp =
                (child.icon && iconMap[child.icon]) ||
                getChildIcon(child.title, child.url);
              return (
                <Link
                  key={child.id}
                  href={child.url || "#"}
                  onClick={onClose}
                  className={`flex items-center gap-2 px-3 py-2 text-sm transition-colors cursor-pointer ${
                    childActive ? "bg-[#0B3A5D]/10" : "hover:bg-slate-50"
                  }`}
                  style={{ color: childActive ? "#0B3A5D" : "#1F2937" }}
                >
                  {childIconComp ? (
                    React.createElement(childIconComp, {
                      size: 16,
                      className: "shrink-0 text-slate-400",
                    })
                  ) : (
                    <Circle size={6} className="shrink-0 text-slate-400" />
                  )}
                  <span className="flex-1 whitespace-nowrap">{child.title}</span>
                  {childHasChildren && (
                    <ChevronRight size={12} className="shrink-0 text-slate-400" />
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Parent menu with children (expanded mode)
  if (hasChildren) {
    return (
      <div key={item.id}>
        <button
          onClick={() => onToggle(item.id)}
          className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer ${itemClass}`}
          style={{ ...itemStyle, paddingLeft: `${level * 14 + 12}px` }}
        >
          {renderIcon(item.icon)}

          <span className="flex-1 text-left text-sm whitespace-nowrap">
            {item.title}
          </span>

          <ChevronDown
            size={15}
            className="shrink-0 text-current"
            style={{
              transform: expanded ? "rotate(0deg)" : "rotate(-90deg)",
              transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          />
        </button>

        <div
          style={{
            maxHeight: expanded ? `${contentHeight}px` : "0px",
            opacity: expanded ? 1 : 0,
            overflow: "hidden",
            transition:
              "max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <div ref={submenuRef} className="mt-1 space-y-0.5">
            {item.children?.map((child) => (
              <MenuItem
                key={child.id}
                item={child}
                level={level + 1}
                pathname={pathname}
                collapsed={collapsed}
                expanded={false}
                onToggle={onToggle}
                onClose={onClose}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Single menu item (no children)
  return (
    <Link
      key={item.id}
      href={item.url || "#"}
      onClick={onClose}
      className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer ${itemClass}`}
      style={{ ...itemStyle, paddingLeft: `${level * 14 + 12}px` }}
    >
      {level === 0 ? renderIcon(item.icon) : renderChildIcon(item.icon)}

      <span className="text-sm whitespace-nowrap">{item.title}</span>
    </Link>
  );
}
