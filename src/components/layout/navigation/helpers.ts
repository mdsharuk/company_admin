import type { MenuItem } from "./types";

/**
 * Check if a URL is currently active based on pathname
 */
export const isActiveUrl = (pathname: string, url?: string): boolean => {
  if (!url) return false;
  return pathname === url || pathname.startsWith(`${url}/`);
};

/**
 * Check if any child item is active (for highlighting parent menus)
 */
export const isChildActive = (
  item: MenuItem,
  pathname: string,
): boolean => {
  if (isActiveUrl(pathname, item.url)) return true;
  return item.children?.some((child) => isChildActive(child, pathname)) || false;
};

/**
 * Build menu tree by filtering out invisible items
 */
export const buildMenuTree = (items: MenuItem[]): MenuItem[] => {
  const processItem = (item: MenuItem): MenuItem | null => {
    if (item.isVisible === false) return null;

    const processedChildren =
      item.children
        ?.map((child) => processItem(child))
        .filter((child): child is MenuItem => child !== null) || [];

    return {
      ...item,
      children: processedChildren,
    };
  };

  return items
    .map((item) => processItem(item))
    .filter((item): item is MenuItem => item !== null);
};

/**
 * Flatten menu items from all modules
 */
export const flattenMenuItems = (
  modules: Array<{ menuTree?: MenuItem[] }>,
): MenuItem[] => {
  return modules.flatMap((mod) => buildMenuTree(mod.menuTree || []));
};
