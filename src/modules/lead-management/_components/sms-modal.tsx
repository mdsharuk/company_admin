"use client";

import { useState } from "react";
import { Modal, Input, message } from "antd";

type SmsModalProps = {
  open: boolean;
  onClose: () => void;
  mobile: string;
};

export function SmsModal({ open, onClose, mobile }: SmsModalProps) {
  const [msgText, setMsgText] = useState("");

  const handleSend = () => {
    if (!msgText.trim()) {
      message.error("Please enter a message");
      return;
    }
    message.success("SMS sent successfully");
    setMsgText("");
    onClose();
  };

  return (
    <Modal
      title="SMS"
      open={open}
      onCancel={onClose}
      footer={
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            style={{ color: '#374151', backgroundColor: '#f3f4f6', border: 'none' }}
            className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSend}
            style={{ color: '#ffffff', backgroundColor: '#0B3A5D', border: 'none' }}
            className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer"
          >
            Send Now
          </button>
        </div>
      }
      width={600}
    >
      <div className="space-y-4 py-2">
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-gray-700 w-20 shrink-0">Mobile :</label>
          <input
            type="text"
            value={mobile}
            readOnly
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-sm text-gray-700"
          />
        </div>
        <div className="flex items-start gap-4">
          <label className="text-sm font-medium text-gray-700 w-20 shrink-0 mt-2">Message :</label>
          <textarea
            value={msgText}
            onChange={(e) => setMsgText(e.target.value)}
            placeholder="Mobile Number"
            rows={5}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
    </Modal>
  );
}
