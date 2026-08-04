"use client";

import React, { useRef, useCallback, useEffect, useState } from "react";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Redo,
  Undo,
  RemoveFormatting,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Link,
  ImagePlus,
  Video,
  Table,
  Subscript,
  Superscript,
  Indent,
  Outdent,
  Highlighter,
  Palette,
  Code,
  Quote,
  ChevronDown,
  Minus,
  Type,
  Heading,
} from "lucide-react";
import MediaLibrary from "@/modules/@common/media-library";
import type { MediaItem } from "@/modules/@common/media-library";

/* ───── types ───── */

interface EditorTinyProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: number;
}

/* ───── tiny primitives ───── */

function ToolbarButton({
  icon: Icon,
  command,
  label,
  editorRef,
  active,
  size = 15,
}: {
  icon: React.ElementType;
  command: string;
  label: string;
  editorRef: React.RefObject<HTMLDivElement | null>;
  active?: boolean;
  size?: number;
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => {
        e.preventDefault();
        editorRef.current?.focus();
        document.execCommand(command, false);
      }}
      title={label}
      className={`p-1.5 rounded transition-colors cursor-pointer ${
        active
          ? "bg-gray-200 text-gray-900"
          : "hover:bg-gray-100 text-gray-600 hover:text-gray-900"
      }`}
    >
      <Icon size={size} />
    </button>
  );
}

function ToolbarDivider() {
  return <span className="w-px h-4 bg-gray-200 mx-0.5" />;
}

/* ───── dropdown wrapper ───── */

function Dropdown({
  trigger,
  children,
  align = "left",
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <div onMouseDown={(e) => { e.preventDefault(); setOpen((p) => !p); }}>
        {trigger}
      </div>
      {open && (
        <div
          className={`absolute top-full mt-1 z-50 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[140px] ${
            align === "right" ? "right-0" : "left-0"
          }`}
          onMouseDown={(e) => e.stopPropagation()}
        >
          {React.Children.map(children, (child) =>
            React.isValidElement(child)
              ? React.cloneElement(child as React.ReactElement<{ onClose?: () => void }>, {
                  onClose: () => setOpen(false),
                })
              : child,
          )}
        </div>
      )}
    </div>
  );
}

function DropdownItem({
  children,
  onClick,
  onClose,
  active,
}: {
  children: React.ReactNode;
  onClick: () => void;
  onClose?: () => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => { onClick(); onClose?.(); }}
      className={`w-full text-left px-3 py-1.5 text-sm flex items-center gap-2 transition-colors cursor-pointer ${
        active ? "bg-gray-100 text-gray-900" : "text-gray-700 hover:bg-gray-50"
      }`}
    >
      {children}
    </button>
  );
}

/* ───── popover (for link / image / video / table / color) ───── */

function Popover({
  trigger,
  content,
  align = "left",
}: {
  trigger: React.ReactNode;
  content: (props: { onClose: () => void }) => React.ReactNode;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const onClose = () => setOpen(false);

  return (
    <div className="relative" ref={ref}>
      <div onMouseDown={(e) => { e.preventDefault(); setOpen((p) => !p); }}>
        {trigger}
      </div>
      {open && (
        <div
          className={`absolute top-full mt-1 z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-3 ${
            align === "right" ? "right-0" : "left-0"
          }`}
          onMouseDown={(e) => e.stopPropagation()}
        >
          {content({ onClose })}
        </div>
      )}
    </div>
  );
}

/* ───── presets ───── */

const BLOCK_STYLES: { label: string; tag: string; icon?: React.ElementType }[] = [
  { label: "Paragraph", tag: "p", icon: Type },
  { label: "Heading 1", tag: "h1", icon: Heading },
  { label: "Heading 2", tag: "h2", icon: Heading },
  { label: "Heading 3", tag: "h3", icon: Heading },
  { label: "Heading 4", tag: "h4", icon: Heading },
  { label: "Preformatted", tag: "pre", icon: Code },
  { label: "Blockquote", tag: "blockquote", icon: Quote },
];

const FONT_COLORS = [
  "#000000", "#434343", "#666666", "#999999", "#B7B7B7", "#CCCCCC", "#D9D9D9", "#EFEFEF", "#F3F3F3", "#FFFFFF",
  "#980000", "#FF0000", "#FF9900", "#FFFF00", "#00FF00", "#00FFFF", "#4A86E8", "#0000FF", "#9900FF", "#FF00FF",
  "#E6B8AF", "#F4CCCC", "#FCE5CD", "#FFF2CC", "#D9EAD3", "#D0E0E3", "#C9DAF8", "#CFE2F3", "#D9D2E9", "#EAD1DC",
  "#DD7E6B", "#EA9999", "#F9CB9C", "#FFE599", "#B6D7A8", "#A2C4C9", "#A4C2F4", "#9FC5E8", "#B4A7D6", "#D5A6BD",
  "#CC4125", "#E06666", "#F6B26B", "#FFD966", "#93C47D", "#76A5AF", "#6D9EEB", "#6FA8DC", "#8E7CC3", "#C27BA0",
  "#A61C00", "#CC0000", "#E69138", "#F1C232", "#6AA84F", "#45818E", "#3C78D8", "#3D85C6", "#674EA7", "#A64D79",
  "#85200C", "#990000", "#B45F06", "#BF9000", "#38761D", "#134F5C", "#1155CC", "#0B5394", "#351C75", "#741B47",
  "#5B0F00", "#660000", "#783F04", "#7F6000", "#274E13", "#0C343D", "#1C4587", "#073763", "#20124D", "#4C1130",
];

const HIGHLIGHT_COLORS = [
  "#FFFFFF", "#FFFF00", "#00FF00", "#00FFFF", "#FF00FF", "#FF0000", "#0000FF", "#000000",
  "#E6B8AF", "#F4CCCC", "#FCE5CD", "#FFF2CC", "#D9EAD3", "#D0E0E3", "#C9DAF8", "#CFE2F3",
];

/* ───── main component ───── */

export default function EditorTiny({
  value,
  onChange,
  placeholder = "Type something...",
  minHeight = 200,
}: EditorTinyProps) {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const isInternalChange = useRef(false);
  const [currentTag, setCurrentTag] = useState("p");
  const [wordCount, setWordCount] = useState(0);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  /* sync external value */
  useEffect(() => {
    if (editorRef.current && !isInternalChange.current) {
      if (editorRef.current.innerHTML !== value) {
        editorRef.current.innerHTML = value;
      }
    }
    isInternalChange.current = false;
    updateCounts();
  }, [value]);

  const updateCounts = useCallback(() => {
    if (!editorRef.current) return;
    const text = editorRef.current.innerText || "";
    const words = text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;
    setWordCount(words);
  }, []);

  /* detect current block tag */
  const detectBlockTag = useCallback(() => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    let node: Node | null = sel.anchorNode;
    while (node && node !== editorRef.current) {
      if (node.nodeType === 1) {
        const tag = (node as HTMLElement).tagName.toLowerCase();
        if (["p", "h1", "h2", "h3", "h4", "pre", "blockquote", "div"].includes(tag)) {
          setCurrentTag(tag === "div" ? "p" : tag);
          return;
        }
      }
      node = node.parentNode;
    }
    setCurrentTag("p");
  }, []);

  const handleInput = useCallback(() => {
    if (editorRef.current) {
      isInternalChange.current = true;
      onChange(editorRef.current.innerHTML);
      updateCounts();
      detectBlockTag();
    }
  }, [onChange, updateCounts, detectBlockTag]);

  const handleSelectionChange = useCallback(() => {
    detectBlockTag();
  }, [detectBlockTag]);

  useEffect(() => {
    document.addEventListener("selectionchange", handleSelectionChange);
    return () => document.removeEventListener("selectionchange", handleSelectionChange);
  }, [handleSelectionChange]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      e.preventDefault();
      document.execCommand("insertText", false, "  ");
    }
  }, []);

  const isEmpty =
    !value ||
    value === "<br>" ||
    value === "<p><br></p>" ||
    value === "<div><br></div>";

  const currentBlockLabel = BLOCK_STYLES.find((s) => s.tag === currentTag)?.label || "Paragraph";

  /* helpers */
  const exec = (cmd: string, val?: string) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, val);
  };

  const insertHTML = (html: string) => {
    editorRef.current?.focus();
    document.execCommand("insertHTML", false, html);
  };

  const applyBlockTag = (tag: string) => {
    editorRef.current?.focus();
    document.execCommand("formatBlock", false, `<${tag}>`);
  };

  return (
    <>
    <div className="border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#0f2c52]/20 focus-within:border-[#0f2c52] transition-all">
      {/* ─── toolbar ─── */}
      <div className="flex items-center flex-wrap gap-0.5 px-2 py-1.5 border-b border-gray-100 bg-gray-50/50">

        {/* Undo / Redo */}
        <ToolbarButton icon={Undo} command="undo" label="Undo" editorRef={editorRef} />
        <ToolbarButton icon={Redo} command="redo" label="Redo" editorRef={editorRef} />

        <ToolbarDivider />

        {/* Block format dropdown */}
        <Dropdown
          trigger={
            <button
              type="button"
              className="flex items-center gap-1 px-2 py-1 rounded hover:bg-gray-100 text-sm text-gray-700 transition-colors select-none"
            >
              <span className="min-w-[70px] text-left text-xs">{currentBlockLabel}</span>
              <ChevronDown size={12} />
            </button>
          }
        >
          {BLOCK_STYLES.map((style) => (
            <DropdownItem
              key={style.tag}
              active={currentTag === style.tag}
              onClick={() => applyBlockTag(style.tag)}
            >
              {style.label}
            </DropdownItem>
          ))}
        </Dropdown>

        <ToolbarDivider />

        {/* Link */}
        <Popover
          trigger={
            <button
              type="button"
              title="Insert Link"
              className="p-1.5 rounded hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Link size={15} />
            </button>
          }
          content={({ onClose }) => <LinkForm exec={exec} onClose={onClose} />}
        />

        {/* Indent */}
        <ToolbarButton icon={Indent} command="indent" label="Indent" editorRef={editorRef} />

        <ToolbarDivider />

        {/* Text style */}
        <ToolbarButton icon={Bold} command="bold" label="Bold" editorRef={editorRef} />
        <ToolbarButton icon={Italic} command="italic" label="Italic" editorRef={editorRef} />
        <ToolbarButton icon={Underline} command="underline" label="Underline" editorRef={editorRef} />
        <ToolbarButton icon={Strikethrough} command="strikeThrough" label="Strikethrough" editorRef={editorRef} />

        <ToolbarDivider />

        {/* Font color */}
        <Popover
          trigger={
            <button
              type="button"
              title="Text Color"
              className="p-1.5 rounded hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors flex flex-col items-center"
            >
              <Palette size={15} />
              <span className="w-3 h-1 bg-black rounded-sm mt-0.5" />
            </button>
          }
          content={({ onClose }) => (
            <ColorGrid
              colors={FONT_COLORS}
              onSelect={(c) => { exec("foreColor", c); onClose(); }}
            />
          )}
        />

        {/* Highlight color */}
        <Popover
          trigger={
            <button
              type="button"
              title="Highlight"
              className="p-1.5 rounded hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors flex flex-col items-center"
            >
              <Highlighter size={15} />
              <span className="w-3 h-1 bg-yellow-300 rounded-sm mt-0.5" />
            </button>
          }
          content={({ onClose }) => (
            <ColorGrid
              colors={HIGHLIGHT_COLORS}
              onSelect={(c) => { exec("hiliteColor", c); onClose(); }}
            />
          )}
        />

        <ToolbarDivider />

        {/* Alignment */}
        <ToolbarButton icon={AlignLeft} command="justifyLeft" label="Align Left" editorRef={editorRef} />
        <ToolbarButton icon={AlignCenter} command="justifyCenter" label="Align Center" editorRef={editorRef} />
        <ToolbarButton icon={AlignRight} command="justifyRight" label="Align Right" editorRef={editorRef} />
        <ToolbarButton icon={AlignJustify} command="justifyFull" label="Justify" editorRef={editorRef} />

        <ToolbarDivider />

        {/* Ordered list */}
        <ToolbarButton icon={ListOrdered} command="insertOrderedList" label="Numbered List" editorRef={editorRef} />

        {/* Unordered list */}
        <ToolbarButton icon={List} command="insertUnorderedList" label="Bullet List" editorRef={editorRef} />

        <ToolbarDivider />

        {/* Superscript / Subscript */}
        <ToolbarButton icon={Superscript} command="superscript" label="Superscript" editorRef={editorRef} />
        <ToolbarButton icon={Subscript} command="subscript" label="Subscript" editorRef={editorRef} />

        <ToolbarDivider />

        {/* Outdent */}
        <ToolbarButton icon={Outdent} command="outdent" label="Outdent" editorRef={editorRef} />

        <ToolbarDivider />

        {/* Horizontal rule */}
        <button
          type="button"
          title="Horizontal Line"
          onMouseDown={(e) => { e.preventDefault(); insertHTML("<hr />"); }}
          className="p-1.5 rounded hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <Minus size={15} />
        </button>

        {/* Video embed */}
        <button
          type="button"
          title="Insert Video"
          onMouseDown={(e) => {
            e.preventDefault();
            editorRef.current?.focus();
            setVideoOpen(true);
          }}
          className="p-1.5 rounded hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <Video size={15} />
        </button>

        {/* Image — opens Media Library */}
        <button
          type="button"
          title="Insert Image"
          onMouseDown={(e) => {
            e.preventDefault();
            editorRef.current?.focus();
            setMediaOpen(true);
          }}
          className="p-1.5 rounded hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ImagePlus size={15} />
        </button>

        {/* Table */}
        <Popover
          trigger={
            <button
              type="button"
              title="Insert Table"
              className="p-1.5 rounded hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Table size={15} />
            </button>
          }
          content={({ onClose }) => <TableForm insertHTML={insertHTML} onClose={onClose} />}
        />

        <ToolbarDivider />

        {/* Clear formatting */}
        <ToolbarButton
          icon={RemoveFormatting}
          command="removeFormat"
          label="Clear Formatting"
          editorRef={editorRef}
        />
      </div>

      {/* ─── editor area ─── */}
      <div className="relative">
        {isEmpty && (
          <div className="absolute top-4 left-5 text-sm text-gray-400 pointer-events-none select-none">
            {placeholder}
          </div>
        )}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          className="w-full px-5 py-4 outline-none text-sm text-gray-900 leading-relaxed
            prose prose-sm max-w-none
            [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-5 [&_ol]:pl-5
            [&_p]:m-0 [&_p]:mb-2
            [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mb-2
            [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mb-2
            [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mb-1
            [&_h4]:text-base [&_h4]:font-semibold [&_h4]:mb-1
            [&_pre]:bg-gray-100 [&_pre]:rounded [&_pre]:p-3 [&_pre]:font-mono [&_pre]:text-xs
            [&_blockquote]:border-l-4 [&_blockquote]:border-gray-300 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-600
            [&_hr]:border-gray-300 [&_hr]:my-4
            [&_table]:border-collapse [&_table]:w-full
            [&_td]:border [&_td]:border-gray-300 [&_td]:px-3 [&_td]:py-2
            [&_th]:border [&_th]:border-gray-300 [&_th]:px-3 [&_th]:py-2 [&_th]:bg-gray-50 [&_th]:font-semibold
            [&_a]:text-blue-600 [&_a]:underline
            [&_img]:max-w-full [&_img]:rounded"
          style={{ minHeight }}
        />
      </div>

      {/* ─── status bar ─── */}
      <div className="flex items-center justify-between px-4 py-1.5 border-t border-gray-100 bg-gray-50/50 text-xs text-gray-400">
        <span className="font-mono">{currentTag}</span>
        <span>{wordCount} words</span>
      </div>
    </div>

    <MediaLibrary
      open={mediaOpen}
      onClose={() => setMediaOpen(false)}
      onSelect={(items: MediaItem[]) => {
        if (items.length > 0) {
          const img = items[0];
          insertHTML(`<img src="${img.url}" alt="${img.name}" class="max-w-full rounded" />`);
        }
      }}
      multiple={false}
      accept={["image/png", "image/jpeg", "image/jpg", "image/gif", "image/webp"]}
    />

    {/* Video modal overlay */}
    {videoOpen && (
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40">
        <VideoForm insertHTML={insertHTML} onClose={() => setVideoOpen(false)} />
      </div>
    )}
    </>
  );
}

/* ═══════════════════════════════════════
   Sub-forms & helpers
   ═══════════════════════════════════════ */

function ColorGrid({
  colors,
  onSelect,
}: {
  colors: string[];
  onSelect: (color: string) => void;
}) {
  return (
    <div className="grid grid-cols-10 gap-0.5 p-1" style={{ width: 200 }}>
      {colors.map((c) => (
        <button
          key={c}
          type="button"
          title={c}
          onClick={() => onSelect(c)}
          className="w-5 h-5 rounded border border-gray-200 hover:scale-125 transition-transform"
          style={{ backgroundColor: c }}
        />
      ))}
    </div>
  );
}

function LinkForm({
  exec,
  onClose,
}: {
  exec: (cmd: string, val?: string) => void;
  onClose: () => void;
}) {
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  return (
    <div className="space-y-2 w-64" onClick={(e) => e.stopPropagation()}>
      <p className="text-xs font-semibold text-gray-700">Insert Link</p>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Link text (optional)"
        className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded outline-none focus:border-[#0f2c52]"
      />
      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://..."
        className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded outline-none focus:border-[#0f2c52]"
      />
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onClose} className="px-3 py-1 text-xs text-gray-500 hover:text-gray-700 cursor-pointer">
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            if (url) {
              const html = text
                ? `<a href="${url}" target="_blank">${text}</a>`
                : `<a href="${url}" target="_blank">${url}</a>`;
              exec("insertHTML", html);
              onClose();
            }
          }}
          className="px-3 py-1 text-xs bg-[#0f2c52] text-white rounded hover:bg-[#0f2c52]/90 cursor-pointer"
        >
          Insert
        </button>
      </div>
    </div>
  );
}

function VideoForm({
  insertHTML,
  onClose,
}: {
  insertHTML: (html: string) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<"general" | "embed" | "advanced">("general");
  const [source, setSource] = useState("");
  const [width, setWidth] = useState("560");
  const [height, setHeight] = useState("315");
  const [locked, setLocked] = useState(true);
  const aspectRatio = 560 / 315;

  const handleWidthChange = (val: string) => {
    setWidth(val);
    if (locked) {
      const w = parseInt(val, 10);
      if (!isNaN(w)) setHeight(String(Math.round(w / aspectRatio)));
    }
  };

  const handleHeightChange = (val: string) => {
    setHeight(val);
    if (locked) {
      const h = parseInt(val, 10);
      if (!isNaN(h)) setWidth(String(Math.round(h * aspectRatio)));
    }
  };

  const toEmbedUrl = (url: string) =>
    url
      .replace(/.*youtube\.com\/watch\?v=/, "https://www.youtube.com/embed/")
      .replace(/.*youtu\.be\//, "https://www.youtube.com/embed/")
      .replace(/.*vimeo\.com\/(\d+)/, "https://player.vimeo.com/video/$1");

  const handleSave = () => {
    if (!source.trim()) return;
    const embedUrl = toEmbedUrl(source.trim());
    insertHTML(
      `<div class="video-wrapper" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:${width}px">` +
        `<iframe src="${embedUrl}" style="position:absolute;top:0;left:0;width:100%;height:100%" frameborder="0" allowfullscreen></iframe>` +
        `</div>`,
    );
    onClose();
  };

  const tabs = [
    { key: "general" as const, label: "General" },
    { key: "embed" as const, label: "Embed" },
    { key: "advanced" as const, label: "Advanced" },
  ];

  return (
    <div className="w-[480px] bg-white rounded-lg shadow-xl border border-gray-200" onClick={(e) => e.stopPropagation()}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
        <h3 className="text-base font-semibold text-gray-900">Insert/Edit Media</h3>
        <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 text-lg leading-none cursor-pointer">&times;</button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 px-5">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
              tab === t.key
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Body */}
      <div className="px-5 py-4">
        {tab === "general" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
              <input
                type="url"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... or https://vimeo.com/..."
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Width</label>
                <input
                  type="number"
                  value={width}
                  onChange={(e) => handleWidthChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Height</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => handleHeightChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              <button
                type="button"
                onClick={() => setLocked(!locked)}
                title={locked ? "Unlock aspect ratio" : "Lock aspect ratio"}
                className={`p-2 rounded-lg border transition-colors mb-px ${
                  locked
                    ? "border-blue-300 bg-blue-50 text-blue-600"
                    : "border-gray-300 text-gray-400 hover:text-gray-600"
                }`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {locked ? (
                    <>
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </>
                  ) : (
                    <>
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 9.9-1" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>
        )}

        {tab === "embed" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Embed Code</label>
              <textarea
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Paste an iframe embed code or video URL here..."
                rows={6}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-mono resize-none"
              />
            </div>
          </div>
        )}

        {tab === "advanced" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Dimensions (px)</label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  value={width}
                  onChange={(e) => handleWidthChange(e.target.value)}
                  placeholder="Width"
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
                <span className="text-gray-400">&times;</span>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => handleHeightChange(e.target.value)}
                  placeholder="Height"
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CSS Class</label>
              <input
                type="text"
                placeholder="e.g. responsive-video"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-end gap-2 px-5 py-3 border-t border-gray-200">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="btn-action"
        >
          Save
        </button>
      </div>
    </div>
  );
}

function TableForm({
  insertHTML,
  onClose,
}: {
  insertHTML: (html: string) => void;
  onClose: () => void;
}) {
  const [hoverRows, setHoverRows] = useState(0);
  const [hoverCols, setHoverCols] = useState(0);
  const GRID_SIZE = 8;

  const insertTable = (r: number, c: number) => {
    if (r < 1 || c < 1) return;
    let html = '<table class="w-full border-collapse">';
    html += "<thead><tr>";
    for (let col = 0; col < c; col++) html += `<th class="border border-gray-300 px-3 py-2 bg-gray-50 font-semibold text-sm">Header ${col + 1}</th>`;
    html += "</tr></thead><tbody>";
    for (let row = 0; row < r - 1; row++) {
      html += "<tr>";
      for (let col = 0; col < c; col++) html += '<td class="border border-gray-300 px-3 py-2 text-sm">&nbsp;</td>';
      html += "</tr>";
    }
    html += "</tbody></table>";
    insertHTML(html);
    onClose();
  };

  const insertRow = (position: "above" | "below") => {
    const html = `<tr>${"<td class='border border-gray-300 px-3 py-2 text-sm'>&nbsp;</td>".repeat(3)}</tr>`;
    if (position === "above") {
      insertHTML(`<thead>${html}</thead>`);
    } else {
      insertHTML(`<tbody>${html}</tbody>`);
    }
    onClose();
  };

  const insertColumn = () => {
    insertHTML('<td class="border border-gray-300 px-3 py-2 text-sm">&nbsp;</td>');
    onClose();
  };

  const deleteTable = () => {
    document.execCommand("delete");
    onClose();
  };

  return (
    <div className="w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-1" onClick={(e) => e.stopPropagation()}>
      {/* Table — grid picker */}
      <div className="px-3 py-2 border-b border-gray-100">
        <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
          <Table size={14} />
          Table
        </div>
        <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}>
          {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => {
            const row = Math.floor(i / GRID_SIZE) + 1;
            const col = (i % GRID_SIZE) + 1;
            const isActive = row <= hoverRows && col <= hoverCols;
            return (
              <div
                key={i}
                onMouseEnter={() => { setHoverRows(row); setHoverCols(col); }}
                onMouseLeave={() => { setHoverRows(0); setHoverCols(0); }}
                onClick={() => insertTable(row, col)}
                className={`w-4 h-4 border rounded-sm cursor-pointer transition-colors ${
                  isActive
                    ? "bg-blue-500 border-blue-600"
                    : "bg-white border-gray-200 hover:border-blue-300"
                }`}
              />
            );
          })}
        </div>
        <p className="text-[11px] text-gray-400 mt-1.5 text-center">
          {hoverRows > 0 && hoverCols > 0 ? `${hoverRows} x ${hoverCols}` : "0x0"}
        </p>
      </div>

      {/* Cell submenu */}
      <button
        type="button"
        onClick={() => { insertHTML('<td class="border border-gray-300 px-3 py-2 text-sm">&nbsp;</td>'); onClose(); }}
        className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
      >
        <span>Cell</span>
        <span className="text-gray-400 text-xs">&#9656;</span>
      </button>

      {/* Row submenu */}
      <div className="relative group">
        <button
          type="button"
          className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <span>Row</span>
          <span className="text-gray-400 text-xs">&#9656;</span>
        </button>
        <div className="hidden group-hover:block absolute left-full top-0 ml-0.5 w-36 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
          <button type="button" onClick={() => insertRow("above")} className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
            Insert row above
          </button>
          <button type="button" onClick={() => insertRow("below")} className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
            Insert row below
          </button>
          <div className="border-t border-gray-100 my-1" />
          <button type="button" className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
            Delete row
          </button>
        </div>
      </div>

      {/* Column submenu */}
      <div className="relative group">
        <button
          type="button"
          className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <span>Column</span>
          <span className="text-gray-400 text-xs">&#9656;</span>
        </button>
        <div className="hidden group-hover:block absolute left-full top-0 ml-0.5 w-36 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
          <button type="button" onClick={() => { insertColumn(); }} className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
            Insert column before
          </button>
          <button type="button" onClick={() => { insertColumn(); }} className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
            Insert column after
          </button>
          <div className="border-t border-gray-100 my-1" />
          <button type="button" className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
            Delete column
          </button>
        </div>
      </div>

      <div className="border-t border-gray-100 my-1" />

      {/* Table properties */}
      <button
        type="button"
        className="w-full text-left px-3 py-2 text-sm text-gray-500 hover:bg-gray-50 transition-colors"
      >
        Table properties
      </button>

      {/* Delete table */}
      <button
        type="button"
        onClick={deleteTable}
        className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
      >
        <span className="text-gray-400">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="9" y1="9" x2="15" y2="15" />
            <line x1="15" y1="9" x2="9" y2="15" />
          </svg>
        </span>
        Delete table
      </button>
    </div>
  );
}
