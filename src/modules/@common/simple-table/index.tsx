"use client";

import React from "react";

export type SimpleTableColumn<T> = {
  key: string;
  title: string;
  render?: (value: unknown, record: T) => React.ReactNode;
  hideOnMobile?: boolean;
  hideOnTablet?: boolean;
};

export type SimpleTableProps<T extends Record<string, unknown>> = {
  columns: SimpleTableColumn<T>[];
  data: T[];
  rowKey?: keyof T | string;
};

export function SimpleTable<T extends Record<string, unknown>>({
  columns,
  data,
  rowKey = "id",
}: SimpleTableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`text-left text-xs font-medium text-gray-500 pb-3 pr-4 last:pr-0 ${
                  col.hideOnMobile ? "hidden md:table-cell" : ""
                } ${col.hideOnTablet ? "hidden lg:table-cell" : ""}`}
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((record, index) => (
            <tr key={String(record[rowKey] ?? index)} className="border-b border-gray-50 hover:bg-gray-50/50">
              {columns.map((col) => {
                const value = record[col.key as keyof T];
                return (
                  <td
                    key={col.key}
                    className={`py-3 pr-4 last:pr-0 ${
                      col.hideOnMobile ? "hidden md:table-cell" : ""
                    } ${col.hideOnTablet ? "hidden lg:table-cell" : ""}`}
                  >
                    {col.render ? col.render(value, record) : (
                      <span className="text-gray-700">{String(value ?? "")}</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StatusBadge({ value, colorMap }: { value: string; colorMap: Record<string, string> }) {
  return (
    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${colorMap[value] || "bg-gray-100 text-gray-600"}`}>
      {value}
    </span>
  );
}
