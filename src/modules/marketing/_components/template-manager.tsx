"use client";

import React, { useState } from "react";
import { Button, Modal, message } from "antd";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import EditorTiny from "@/modules/@common/editor/EditorTiny";
import { mockMessageTemplates } from "@/data/marketing.data";
import type { MessageTemplate, TemplateType } from "@/types/marketing.types";

const typeIcons: Record<string, React.ReactNode> = {
  Email: <span className="text-blue-500 text-xs font-medium">Email</span>,
  SMS: <span className="text-green-500 text-xs font-medium">SMS</span>,
  WhatsApp: <span className="text-emerald-500 text-xs font-medium">WhatsApp</span>,
};

type Props = { type: TemplateType };

export default function TemplateManager({ type }: Props) {
  const [templates, setTemplates] = useState<MessageTemplate[]>(mockMessageTemplates.filter((t) => t.type === type));
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<MessageTemplate | null>(null);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const openAdd = () => { setEditing(null); setName(""); setSubject(""); setBody(""); setShowModal(true); };
  const openEdit = (t: MessageTemplate) => { setEditing(t); setName(t.name); setSubject(t.subject || ""); setBody(t.body); setShowModal(true); };

  const handleSave = () => {
    if (!name.trim()) { message.error("Template name is required"); return; }
    if (editing) {
      setTemplates((prev) => prev.map((t) => t.id === editing.id ? { ...t, name, subject, body, updatedAt: new Date().toISOString().slice(0, 10) } : t));
      message.success("Template updated");
    } else {
      const newTpl: MessageTemplate = { id: `TPL-${Date.now()}`, name, type, subject: type === "Email" ? subject : undefined, body, createdAt: new Date().toISOString().slice(0, 10), updatedAt: new Date().toISOString().slice(0, 10) };
      setTemplates((prev) => [...prev, newTpl]);
      message.success("Template created");
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({ title: "Delete template?", content: "This action cannot be undone.", onOk: () => { setTemplates((prev) => prev.filter((t) => t.id !== id)); message.success("Template deleted"); } });
  };

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "name", title: "Name" },
    ...(type === "Email" ? [{ key: "subject", title: "Subject", render: (_v: unknown, r: Record<string, unknown>) => (r as unknown as MessageTemplate).subject || "—" }] : []),
    { key: "body", title: "Body", render: (_v, r) => { const t = r as unknown as MessageTemplate; const text = t.body.replace(/<[^>]*>/g, ""); return <span className="text-xs text-gray-500 line-clamp-2">{text.slice(0, 100)}{text.length > 100 ? "..." : ""}</span>; } },
    { key: "updatedAt", title: "Updated" },
    {
      key: "actions", title: "Actions",
      render: (_v, r) => {
        const t = r as unknown as MessageTemplate;
        return (
          <div className="flex items-center gap-1">
            <Button size="small" icon={<Edit2 size={12} />} className="border-gray-300" onClick={() => openEdit(t)}>Edit</Button>
            <Button size="small" icon={<Trash2 size={12} />} style={{ color: "#fff", backgroundColor: "#EF4444", borderColor: "#EF4444" }} onClick={() => handleDelete(t.id)}>Delete</Button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">{type} Templates</h3>
          <p className="text-xs text-gray-500">{templates.length} templates</p>
        </div>
        <Button icon={<Plus size={14} />} className="border-gray-300 hover:border-gray-400 rounded-lg text-gray-600 hover:text-gray-800" onClick={openAdd}>Add Template</Button>
      </div>

      <CommonTable
        title=""
        data={templates as unknown as Record<string, unknown>[]}
        columns={columns}
        searchPlaceholder={`Search ${type.toLowerCase()} templates...`}
        searchKey={(r: Record<string, unknown>, term: string) => { const t = r as unknown as MessageTemplate; return t.name.toLowerCase().includes(term.toLowerCase()); }}
      />

      <Modal open={showModal} onCancel={() => setShowModal(false)} footer={null} width={700} destroyOnClose>
        <div className="space-y-4 py-2">
          <h3 className="text-sm font-semibold text-gray-900">{editing ? "Edit" : "Add"} {type} Template</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Template Name *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
          </div>
          {type === "Email" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <input value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Body *</label>
            <EditorTiny value={body} onChange={setBody} placeholder="Template content..." minHeight={150} />
          </div>
          <div className="flex justify-end gap-2">
            <Button onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="primary" style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" onClick={handleSave}>{editing ? "Update" : "Create"} Template</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
