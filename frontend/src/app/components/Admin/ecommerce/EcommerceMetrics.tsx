"use client";

import React from "react";
import Badge from "../ui/badge/Badge";
import { ArrowDownIcon, ArrowUpIcon } from "@/icons";

export interface MetricItem {
  label: string;
  value: number | string;
  trend?: "up" | "down";
  percent?: string;
  icon: React.ReactNode;
}

interface EcommerceMetricsProps {
  items?: MetricItem[];
}

export const EcommerceMetrics: React.FC<EcommerceMetricsProps> = ({
  items = [],
}) => {
  if (items.length === 0) {
    return null; // ✅ best practice: silent fail
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
      {items.map((item, index) => (
        <div
          key={index}
          className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800">
            {item.icon}
          </div>

          <div className="mt-5 flex items-end justify-between">
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {item.label}
              </span>
              <h4 className="mt-2 text-title-sm font-bold text-gray-800 dark:text-white/90">
                {item.value}
              </h4>
            </div>

            {item.trend && (
              <Badge color={item.trend === "up" ? "success" : "error"}>
                {item.trend === "up" ? <ArrowUpIcon /> : <ArrowDownIcon />}
                {item.percent}
              </Badge>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
