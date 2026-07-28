"use client";

import React, { useState } from "react";
import { Modal } from "antd";
import Breadcrumb from "@/modules/@common/breadcrumb";
import TasksTable from "@/modules/task-followup/_components/tasks-table";
import AddTaskForm from "@/modules/task-followup/_components/add-task-form";
import type { Task } from "@/types/task-followup.types";

export default function TaskFollowupOverdueTasksPage() {
  const [showAdd, setShowAdd] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <TasksTable filter="overdue" onAdd={() => setShowAdd(true)} onEdit={(t) => setEditingTask(t)} />
      <Modal open={showAdd} onCancel={() => setShowAdd(false)} footer={null} width={800} destroyOnClose>
        <AddTaskForm onSubmit={() => setShowAdd(false)} onCancel={() => setShowAdd(false)} />
      </Modal>
      <Modal open={!!editingTask} onCancel={() => setEditingTask(null)} footer={null} width={800} destroyOnClose>
        {editingTask && <AddTaskForm task={editingTask} onSubmit={() => setEditingTask(null)} onCancel={() => setEditingTask(null)} />}
      </Modal>
    </div>
  );
}
