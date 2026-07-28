"use client";

import React, { useState, useMemo } from "react";
import {
  Modal,
  Input,
  Select,
  DatePicker,
  Button,
  Pagination,
  Upload,
  Checkbox,
  Empty,
  Form,
  message,
} from "antd";
import {
  SearchOutlined,
  PlusOutlined,
  UploadOutlined,
  FolderOutlined,
} from "@ant-design/icons";
import "./media-library.scss";

const { RangePicker } = DatePicker;

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  thumbnail: string;
  type: "image" | "video" | "document";
  category: string;
  size: number;
  createdAt: string;
}

export interface MediaLibraryProps {
  open: boolean;
  onClose: () => void;
  onSelect?: (items: MediaItem[]) => void;
  multiple?: boolean;
  accept?: string[];
}

const INITIAL_CATEGORIES = [
  { label: "All", key: "all" },
  { label: "category", key: "category" },
  { label: "OG image", key: "OG image" },
  { label: "Global Resources", key: "Global Resources" },
  { label: "Blog Image", key: "Blog Image" },
];

const DEMO_MEDIA: MediaItem[] = [
  { id: "1", name: "Top Immigration Case Management Software", url: "https://picsum.photos/seed/imm1/400/300", thumbnail: "https://picsum.photos/seed/imm1/400/300", type: "image", category: "category", size: 245000, createdAt: "2024-01-15" },
  { id: "2", name: "RCIC CRM for Canadian Consultants", url: "https://picsum.photos/seed/imm2/400/300", thumbnail: "https://picsum.photos/seed/imm2/400/300", type: "image", category: "category", size: 180000, createdAt: "2024-01-16" },
  { id: "3", name: "Immigration Firm AI Automation Tools", url: "https://picsum.photos/seed/imm3/400/300", thumbnail: "https://picsum.photos/seed/imm3/400/300", type: "image", category: "category", size: 320000, createdAt: "2024-01-17" },
  { id: "4", name: "Immigration Chatbot for Canada Website", url: "https://picsum.photos/seed/imm4/400/300", thumbnail: "https://picsum.photos/seed/imm4/400/300", type: "image", category: "category", size: 275000, createdAt: "2024-01-18" },
  { id: "5", name: "Immigration Chatbot", url: "https://picsum.photos/seed/imm5/400/300", thumbnail: "https://picsum.photos/seed/imm5/400/300", type: "image", category: "category", size: 195000, createdAt: "2024-01-19" },
  { id: "6", name: "How to Build Trust for an Immigration Firm Brand", url: "https://picsum.photos/seed/imm6/400/300", thumbnail: "https://picsum.photos/seed/imm6/400/300", type: "image", category: "category", size: 210000, createdAt: "2024-01-20" },
  { id: "7", name: "Immigration Website Design Canada", url: "https://picsum.photos/seed/imm7/400/300", thumbnail: "https://picsum.photos/seed/imm7/400/300", type: "image", category: "category", size: 175000, createdAt: "2024-01-21" },
  { id: "8", name: "Immigration Consultant Personal Brand", url: "https://picsum.photos/seed/imm8/400/300", thumbnail: "https://picsum.photos/seed/imm8/400/300", type: "image", category: "category", size: 190000, createdAt: "2024-01-22" },
  { id: "9", name: "RCIC Logo Design", url: "https://picsum.photos/seed/imm9/400/300", thumbnail: "https://picsum.photos/seed/imm9/400/300", type: "image", category: "OG image", size: 85000, createdAt: "2024-01-23" },
  { id: "10", name: "Local SEO Google Maps", url: "https://picsum.photos/seed/imm10/400/300", thumbnail: "https://picsum.photos/seed/imm10/400/300", type: "image", category: "OG image", size: 150000, createdAt: "2024-01-24" },
  { id: "11", name: "Rank Higher on Google", url: "https://picsum.photos/seed/imm11/400/300", thumbnail: "https://picsum.photos/seed/imm11/400/300", type: "image", category: "Global Resources", size: 190000, createdAt: "2024-01-25" },
  { id: "12", name: "50-Point SEO Checklist", url: "https://picsum.photos/seed/imm12/400/300", thumbnail: "https://picsum.photos/seed/imm12/400/300", type: "image", category: "Global Resources", size: 220000, createdAt: "2024-01-26" },
  { id: "13", name: "Blog Header Image", url: "https://picsum.photos/seed/blog1/400/300", thumbnail: "https://picsum.photos/seed/blog1/400/300", type: "image", category: "Blog Image", size: 220000, createdAt: "2024-02-01" },
  { id: "14", name: "Case Study Banner", url: "https://picsum.photos/seed/blog2/400/300", thumbnail: "https://picsum.photos/seed/blog2/400/300", type: "image", category: "Blog Image", size: 280000, createdAt: "2024-02-02" },
  { id: "15", name: "Team Photo Office", url: "https://picsum.photos/seed/team1/400/300", thumbnail: "https://picsum.photos/seed/team1/400/300", type: "image", category: "Global Resources", size: 350000, createdAt: "2024-02-03" },
  { id: "16", name: "Consultation Meeting", url: "https://picsum.photos/seed/team2/400/300", thumbnail: "https://picsum.photos/seed/team2/400/300", type: "image", category: "Global Resources", size: 310000, createdAt: "2024-02-04" },
  { id: "17", name: "Student Visa Process", url: "https://picsum.photos/seed/visa1/400/300", thumbnail: "https://picsum.photos/seed/visa1/400/300", type: "image", category: "category", size: 195000, createdAt: "2024-02-05" },
  { id: "18", name: "Study Abroad Destination", url: "https://picsum.photos/seed/visa2/400/300", thumbnail: "https://picsum.photos/seed/visa2/400/300", type: "image", category: "category", size: 210000, createdAt: "2024-02-06" },
];

export default function MediaLibrary({
  open,
  onClose,
  onSelect,
  multiple = true,
}: MediaLibraryProps) {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedMedia, setSelectedMedia] = useState<Set<string>>(new Set());
  const [searchName, setSearchName] = useState("");
  const [filterType, setFilterType] = useState<string>("Image");
  const [dateRange, setDateRange] = useState<[any, any] | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [goToPage, setGoToPage] = useState("");

  // Create folder modal state
  const [folderModalOpen, setFolderModalOpen] = useState(false);
  const [folderForm] = Form.useForm();
  const [creatingFolder, setCreatingFolder] = useState(false);

  const filteredMedia = useMemo(() => {
    return DEMO_MEDIA.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      if (searchName && !item.name.toLowerCase().includes(searchName.toLowerCase())) return false;
      if (filterType && filterType !== "Image" && item.type !== filterType.toLowerCase()) return false;
      return true;
    });
  }, [activeCategory, searchName, filterType]);

  const totalPages = Math.ceil(filteredMedia.length / pageSize);

  const paginatedMedia = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredMedia.slice(start, start + pageSize);
  }, [filteredMedia, currentPage, pageSize]);

  const toggleSelect = (id: string) => {
    setSelectedMedia((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!multiple) next.clear();
        next.add(id);
      }
      return next;
    });
  };

  const handleInsert = () => {
    const items = DEMO_MEDIA.filter((m) => selectedMedia.has(m.id));
    onSelect?.(items);
    onClose();
  };

  const handleReset = () => {
    setSearchName("");
    setFilterType("Image");
    setDateRange(null);
    setActiveCategory("all");
    setCurrentPage(1);
    setGoToPage("");
  };

  const handleUpload = (info: any) => {
    if (info.file.status === "done") {
      message.success(`${info.file.name} uploaded successfully`);
    } else if (info.file.status === "error") {
      message.error(`${info.file.name} upload failed`);
    }
  };

  const handleGoToPage = () => {
    const page = parseInt(goToPage, 10);
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      setGoToPage("");
    }
  };

  const handleCreateFolder = async () => {
    try {
      const values = await folderForm.validateFields();
      const folderName = values.folderName.trim();

      if (categories.some((c) => c.key.toLowerCase() === folderName.toLowerCase())) {
        message.warning("A folder with this name already exists");
        return;
      }

      setCreatingFolder(true);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 300));

      const newCategory = { label: folderName, key: folderName };
      setCategories((prev) => [...prev, newCategory]);
      setActiveCategory(folderName);
      setCurrentPage(1);
      folderForm.resetFields();
      setFolderModalOpen(false);
      message.success(`Folder "${folderName}" created successfully`);
    } catch {
      // validation error, ignore
    } finally {
      setCreatingFolder(false);
    }
  };

  const startItem = filteredMedia.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, filteredMedia.length);

  return (
    <>
      <Modal
        title={<span className="ml-title">Media Library</span>}
        open={open}
        onCancel={onClose}
        width={1400}
        className="media-library-modal"
        footer={
          <div className="ml-footer">
            <Button onClick={onClose} className="ml-footer-cancel">Cancel</Button>
            <Button
              type="primary"
              danger
              disabled={selectedMedia.size === 0}
              onClick={handleInsert}
              className="ml-footer-insert"
            >
              Insert
            </Button>
          </div>
        }
      >
        <div className="ml-body">
          {/* Left Sidebar */}
          <div className="ml-sidebar">
            <Button
              type="primary"
              danger
              block
              icon={<UploadOutlined />}
              className="ml-add-files-btn"
              onClick={() => setFolderModalOpen(true)}
            >
              Add Files
            </Button>

            <div className="ml-category-list">
              {categories.map((cat) => (
                <div
                  key={cat.key}
                  className={`ml-category-item ${activeCategory === cat.key ? "active" : ""}`}
                  onClick={() => {
                    setActiveCategory(cat.key);
                    setCurrentPage(1);
                  }}
                >
                  {cat.key === "all" ? (
                    <span className="ml-cat-all-label">All</span>
                  ) : (
                    <>
                      <FolderOutlined className="ml-cat-icon" />
                      <span>{cat.label}</span>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="ml-content">
            {/* Toolbar */}
            <div className="ml-toolbar">
              <div className="ml-toolbar-left">
                <Input
                  prefix={<SearchOutlined />}
                  placeholder="Search by Name"
                  value={searchName}
                  onChange={(e) => {
                    setSearchName(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="ml-search-input"
                  allowClear
                />
                <Select
                  value={filterType}
                  onChange={(val) => {
                    setFilterType(val);
                    setCurrentPage(1);
                  }}
                  className="ml-type-select"
                  options={[
                    { label: "Image", value: "Image" },
                    { label: "Video", value: "Video" },
                    { label: "Document", value: "Document" },
                  ]}
                />
                <RangePicker
                  value={dateRange as any}
                  onChange={(dates) => setDateRange(dates as any)}
                  className="ml-date-range"
                  placeholder={["Start date", "End date"]}
                />
                <Button onClick={handleReset} className="ml-reset-btn">
                  Reset
                </Button>
              </div>
              <div className="ml-toolbar-right">
                <Upload
                  showUploadList={false}
                  customRequest={({ file, onSuccess }) => {
                    setTimeout(() => onSuccess?.("ok"), 0);
                  }}
                  onChange={handleUpload}
                >
                  <Button type="primary" danger icon={<PlusOutlined />} className="ml-add-new-btn">
                    Add New
                  </Button>
                </Upload>
              </div>
            </div>

            {/* Category Label */}
            <div className="ml-category-label">
              {activeCategory === "all" ? "All" : activeCategory}
            </div>

            {/* Grid */}
            <div className="ml-grid">
              {paginatedMedia.length === 0 ? (
                <div className="ml-empty">
                  <Empty description="No media found" />
                </div>
              ) : (
                paginatedMedia.map((item) => (
                  <div
                    key={item.id}
                    className={`ml-card ${selectedMedia.has(item.id) ? "selected" : ""}`}
                    onClick={() => toggleSelect(item.id)}
                  >
                    <div className="ml-card-checkbox">
                      <Checkbox checked={selectedMedia.has(item.id)} />
                    </div>
                    <div className="ml-card-image">
                      <img src={item.thumbnail} alt={item.name} loading="lazy" />
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Pagination */}
            <div className="ml-pagination">
              <span className="ml-pagination-info">
                {startItem} to {endItem} of {filteredMedia.length}
              </span>
              <div className="ml-pagination-pages">
                <button
                  className="ml-page-btn"
                  disabled={currentPage <= 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  ‹
                </button>
                {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                  let page: number;
                  if (totalPages <= 7) {
                    page = i + 1;
                  } else if (currentPage <= 4) {
                    page = i + 1;
                  } else if (currentPage >= totalPages - 3) {
                    page = totalPages - 6 + i;
                  } else {
                    page = currentPage - 3 + i;
                  }
                  return (
                    <button
                      key={page}
                      className={`ml-page-btn ${currentPage === page ? "active" : ""}`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  );
                })}
                {totalPages > 7 && (
                  <span className="ml-page-ellipsis">...</span>
                )}
                {totalPages > 7 && (
                  <button
                    className={`ml-page-btn ${currentPage === totalPages ? "active" : ""}`}
                    onClick={() => setCurrentPage(totalPages)}
                  >
                    {totalPages}
                  </button>
                )}
                <button
                  className="ml-page-btn"
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  ›
                </button>
              </div>
              <div className="ml-pagination-size">
                <Select
                  value={pageSize}
                  onChange={(val) => {
                    setPageSize(val);
                    setCurrentPage(1);
                  }}
                  size="small"
                  className="ml-page-size-select"
                  options={[
                    { label: "12 / page", value: 12 },
                    { label: "24 / page", value: 24 },
                    { label: "36 / page", value: 36 },
                    { label: "48 / page", value: 48 },
                  ]}
                />
              </div>
              <div className="ml-pagination-goto">
                <span>Go to</span>
                <Input
                  size="small"
                  className="ml-goto-input"
                  value={goToPage}
                  onChange={(e) => setGoToPage(e.target.value)}
                  onPressEnter={handleGoToPage}
                />
                <span>Page</span>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* Create Folder Modal */}
      <Modal
        title="Create New Folder"
        open={folderModalOpen}
        onCancel={() => {
          setFolderModalOpen(false);
          folderForm.resetFields();
        }}
        onOk={handleCreateFolder}
        confirmLoading={creatingFolder}
        okText="Create Folder"
        cancelText="Cancel"
        className="ml-folder-modal"
        destroyOnHidden
      >
        <Form form={folderForm} layout="vertical" className="ml-folder-form">
          <Form.Item
            name="folderName"
            label="Folder Name"
            rules={[
              { required: true, message: "Please enter a folder name" },
              { min: 2, message: "Folder name must be at least 2 characters" },
              {
                pattern: /^[a-zA-Z0-9\s-_]+$/,
                message: "Only letters, numbers, spaces, hyphens and underscores allowed",
              },
            ]}
          >
            <Input
              placeholder="Enter folder name"
              prefix={<FolderOutlined style={{ color: "#999" }} />}
              autoFocus
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
