"use client";

import { useRef, useState } from "react";
import { Drawer, Select, Input, message } from "antd";
import { FileSpreadsheet, Download, X } from "lucide-react";

type ImportLeadsDrawerProps = {
  open: boolean;
  onClose: () => void;
  importActionType: string;
  setImportActionType: (v: string) => void;
  importCreateDate: string;
  setImportCreateDate: (v: string) => void;
};

export function ImportLeadsDrawer({ open, onClose, importActionType, setImportActionType, importCreateDate, setImportCreateDate }: ImportLeadsDrawerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileSelect = (file: File) => {
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (ext !== "csv" && ext !== "xlsx" && ext !== "xls") {
      message.error("Only .csv and .xlsx files are supported");
      return;
    }
    setSelectedFile(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  const handleImport = () => {
    if (!selectedFile) {
      message.error("Please select a file to import");
      return;
    }
    message.success(`"${selectedFile.name}" imported successfully`);
    setSelectedFile(null);
    onClose();
  };

  const handleClose = () => {
    setSelectedFile(null);
    onClose();
  };

  return (
    <Drawer
      title="Import Leads"
      placement="right"
      onClose={handleClose}
      open={open}
      width={500}
      closable={false}
      footer={
        <div className="flex justify-end gap-2">
          <button onClick={handleClose} style={{ color: '#374151', backgroundColor: '#f3f4f6', border: 'none' }} className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer">Cancel</button>
          <button onClick={handleImport} style={{ color: '#ffffff', backgroundColor: '#0B3A5D', border: 'none' }} className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer">Import</button>
        </div>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Import leads</label>
          <input ref={fileInputRef} type="file" accept=".csv,.xlsx,.xls" onChange={handleInputChange} className="hidden" />
          <div
            onClick={() => fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer ${
              isDragOver ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-blue-400 hover:bg-blue-50/50"
            }`}
          >
            {selectedFile ? (
              <div className="flex flex-col items-center gap-2">
                <FileSpreadsheet size={40} className="text-green-500" />
                <p className="text-sm font-medium text-gray-900">{selectedFile.name}</p>
                <p className="text-xs text-gray-500">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                <button
                  onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}
                  className="inline-flex items-center gap-1 text-xs text-red-500 hover:text-red-700 cursor-pointer"
                >
                  <X size={12} />Remove
                </button>
              </div>
            ) : (
              <>
                <FileSpreadsheet size={40} className="mx-auto mb-3 text-gray-400" />
                <p className="text-sm text-blue-600 font-medium">Drop or upload your file here</p>
                <p className="text-xs text-gray-400 mt-1">(.csv, .xlsx formats supported)</p>
              </>
            )}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Action Type</label>
          <Select value={importActionType} onChange={setImportActionType} className="w-full"
            options={[{ label: "Create new leads", value: "Create new leads" }, { label: "Update existing leads", value: "Update existing leads" }]} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Create Date</label>
          <Input type="date" value={importCreateDate} onChange={(e) => setImportCreateDate(e.target.value)} />
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-700">
            <span className="font-medium">To make sure every record is imported, your file must have data in these mandatory fields</span>
          </p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors cursor-pointer">
          <Download size={14} />Example File
        </button>
      </div>
    </Drawer>
  );
}
