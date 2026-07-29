"use client";

import React, { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { Drawer } from "antd";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { RootState } from "@/store";
import { flattenMenuItems } from "./helpers";
import { MenuItem } from "./MenuItem";
import type { SidebarProps } from "./types";

export function Sidebar({
  isOpen = true,
  onClose,
  collapsed = false,
  onToggleCollapse,
}: SidebarProps) {
  const pathname = usePathname();
  const modules = useSelector((s: RootState) => s.nav.modules);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  // Build and memoize menu items
  const menuItems = useMemo(() => {
    const items = flattenMenuItems(modules);
    // Remove "Logout" from any menu's children
    return items.map((item) => {
      if (item.children && item.children.length > 0) {
        return {
          ...item,
          children: item.children.filter(
            (child) =>
              child.id?.toLowerCase() !== "logout" &&
              child.title?.toLowerCase() !== "logout"
          ),
        };
      }
      return item;
    });
  }, [modules]);

  // Load expanded state from localStorage and auto-expand active parent on mount
  useEffect(() => {
    if (menuItems.length === 0) return;

    const saved = localStorage.getItem("sidebar_expanded_menus");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setExpandedMenus(parsed);
          return;
        }
      } catch {}
    }

    // Auto-expand the parent of the currently active route
    const activeParent = menuItems.find(
      (item) => item.children?.some((child) => child.url && pathname.startsWith(child.url))
    );
    if (activeParent) {
      setExpandedMenus([activeParent.id]);
    }
  }, [menuItems, pathname]);

  // Persist expanded state to localStorage
  useEffect(() => {
    if (expandedMenus.length > 0) {
      localStorage.setItem("sidebar_expanded_menus", JSON.stringify(expandedMenus));
    } else {
      localStorage.removeItem("sidebar_expanded_menus");
    }
  }, [expandedMenus]);

  // Close all expanded menus when sidebar collapses
  useEffect(() => {
    if (collapsed) {
      setExpandedMenus([]);
    }
  }, [collapsed]);

  // Toggle a menu item's expanded state (accordion: only one open at a time)
  const toggleMenu = (menuId: string) => {
    setExpandedMenus((prev) => (prev.includes(menuId) ? [] : [menuId]));
  };

  // Sidebar width based on collapsed state
  const sidebarWidth = collapsed ? 68 : 320;

  // Main menu content (shared between desktop sidebar and mobile drawer)
  const menuContent = (
    <div className="relative flex flex-col h-full">
      {/* Menu Navigation */}
      <nav
        className="flex-1 overflow-y-auto font-[family-name:var(--font-instrument-sans)] pb-[20px] lg:pb-[70px]"
        style={{
          paddingTop: "4px",
          paddingLeft: collapsed ? "8px" : "12px",
          paddingRight: collapsed ? "8px" : "12px",
          transition: "padding 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div
          style={{
            transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
          className={collapsed ? "space-y-1" : "space-y-0.5"}
        >
          {menuItems.length > 0 ? (
            menuItems.map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                pathname={pathname}
                collapsed={collapsed}
                expanded={expandedMenus.includes(item.id)}
                onToggle={toggleMenu}
                onClose={onClose}
              />
            ))
          ) : (
            <div className="rounded-lg border border-dashed border-slate-200 p-4 text-center text-sm text-slate-400">
              No menu found
            </div>
          )}
        </div>
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="hidden h-screen shrink-0 border-r border-slate-100 bg-white lg:block relative"
        style={{
          width: sidebarWidth,
          transition: "width 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div className="overflow-hidden h-full">
          {menuContent}
        </div>
        {/* Collapse Toggle Button - outside overflow so it's always visible */}
        <button
          onClick={onToggleCollapse}
          className="absolute top-4 -right-4 z-50 flex items-center justify-center w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-400 hover:text-slate-600 hover:bg-slate-50 shadow-sm transition-colors"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </aside>

      {/* Mobile Drawer */}
      <Drawer
        title={null}
        closable={false}
        closeIcon={null}
        placement="left"
        open={isOpen}
        onClose={onClose}
        className="sa-mobile-drawer"
        rootClassName="sa-mobile-drawer-root"
        styles={{
          body: { padding: 0, overflowY: "auto" },
          header: { display: "none", padding: 0 },
        }}
        width={288}
      >
        {menuContent}
      </Drawer>
    </>
  );
}

export default Sidebar;
