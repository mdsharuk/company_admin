export interface MenuItem {
  id: string;
  title: string;
  url?: string;
  icon?: string;
  isVisible?: boolean;
  parentId?: string | null;
  children?: MenuItem[];
}

export interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}
