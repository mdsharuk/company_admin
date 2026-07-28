"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import type { CounsellingNote } from "@/types/counselling.types";
import { Plus, MessageSquare, BookOpen, AlertCircle, GraduationCap, Plane } from "lucide-react";
import EditorTiny from "@/modules/@common/editor/EditorTiny";

type CounsellingNotesProps = {
  data: CounsellingNote[];
};

const typeConfig: Record<string, { color: string; bg: string; icon: React.ElementType }> = {
  General: { color: "text-gray-600", bg: "bg-gray-100", icon: MessageSquare },
  "Follow-up": { color: "text-blue-600", bg: "bg-blue-100", icon: BookOpen },
  Academic: { color: "text-purple-600", bg: "bg-purple-100", icon: GraduationCap },
  Visa: { color: "text-emerald-600", bg: "bg-emerald-100", icon: Plane },
  Important: { color: "text-red-600", bg: "bg-red-100", icon: AlertCircle },
};

export function CounsellingNotes({ data }: CounsellingNotesProps) {
  const [selectedStudent, setSelectedStudent] = useState<string>(
    data[0]?.studentName || ""
  );
  const [newNote, setNewNote] = useState("");
  const [noteType, setNoteType] = useState<string>("General");
  const [notes, setNotes] = useState<CounsellingNote[]>(data);

  const students = [...new Set(data.map((n) => n.studentName))];
  const filteredNotes = notes
    .filter((n) => n.studentName === selectedStudent)
    .sort((a, b) => b.date.localeCompare(a.date));

  const isEditorEmpty = (html: string) =>
    !html || html === "<br>" || html === "<p><br></p>" || html === "<div><br></div>" || html.replace(/<[^>]*>/g, "").trim().length === 0;

  const handleAddNote = () => {
    if (isEditorEmpty(newNote) || !selectedStudent) return;
    const note: CounsellingNote = {
      id: `CN${String(notes.length + 1).padStart(3, "0")}`,
      studentName: selectedStudent,
      studentId: "STU001",
      counsellor: "Current Counsellor",
      date: new Date().toISOString().replace("T", " ").slice(0, 16),
      content: newNote.trim(),
      type: noteType as CounsellingNote["type"],
    };
    setNotes((prev) => [note, ...prev]);
    setNewNote("");
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Counselling Notes
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Timeline of notes per student
            </p>
          </div>
          <select
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {students.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Add Note */}
        <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <select
              value={noteType}
              onChange={(e) => setNoteType(e.target.value)}
              className="px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-lg bg-white focus:outline-none"
            >
              {Object.keys(typeConfig).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <EditorTiny
            value={newNote}
            onChange={(val) => setNewNote(val)}
            placeholder="Add a note about this student..."
            minHeight={120}
          />
          <div className="flex justify-end mt-3">
            <button
              onClick={handleAddNote}
              disabled={isEditorEmpty(newNote)}
              className="inline-flex items-center gap-1.5 bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus size={14} />
              Add Note
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
          <div className="space-y-4">
            {filteredNotes.map((note) => {
              const config = typeConfig[note.type] || typeConfig.General;
              const Icon = config.icon;
              return (
                <div key={note.id} className="relative pl-10">
                  <div
                    className={`absolute left-2.5 w-4 h-4 rounded-full ${config.bg} flex items-center justify-center ring-4 ring-white`}
                  >
                    <Icon size={10} className={config.color} />
                  </div>
                  <div className="p-4 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${config.bg} ${config.color}`}
                        >
                          {note.type}
                        </span>
                        <span className="text-xs text-gray-400">
                          {note.counsellor}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400">{note.date}</span>
                    </div>
                    <p className="text-sm text-gray-700">{note.content}</p>
                  </div>
                </div>
              );
            })}
            {filteredNotes.length === 0 && (
              <div className="pl-10 text-center py-8">
                <p className="text-sm text-gray-400">No notes yet for this student.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
