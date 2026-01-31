import type { Metadata } from "next";
import { cookies } from "next/headers";
import React from "react";

import MonthlyTarget from "@/app/components/Admin/ecommerce/MonthlyTarget";
import MonthlySalesChart from "@/app/components/Admin/ecommerce/MonthlySalesChart";
import StatisticsChart from "@/app/components/Admin/ecommerce/StatisticsChart";
import RecentOrders from "@/app/components/Admin/ecommerce/RecentOrders";
import DemographicCard from "@/app/components/Admin/ecommerce/DemographicCard";
import {
  EcommerceMetrics,
  MetricItem,
} from "@/app/components/Admin/ecommerce/EcommerceMetrics";

import {
  BoxIconLine,
  GroupIcon,
  FolderIcon,
} from "@/icons";

export const metadata: Metadata = {
  title: "Bisma | Software Engineer",
  description: "",
};

// ===============================
// SERVER FETCH (BEST PRACTICE)
// ===============================
async function getDashboardData() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  console.log("=== DASHBOARD FETCH DEBUG ===");
  console.log("1. Token exists?", !!token);

  if (!token) {
    throw new Error("Unauthenticated");
  }

  const url = "http://localhost:5000/api/admin/dashboard";
  console.log("2. Fetching URL:", url);

  try {
    const res = await fetch(url, {
      headers: {
        Cookie: `token=${token.value}`,
      },
      cache: "no-store",
    });

    console.log("3. Response status:", res.status);
    console.log("4. Response headers:", Object.fromEntries(res.headers.entries()));

    if (!res.ok) {
      const errorText = await res.text();
      console.error("5. Error response body:", errorText);
      throw new Error(`Failed to fetch dashboard: ${res.status}`);
    }

    const data = await res.json();
    console.log("6. Success! Data:", data);
    return data;
    
  } catch (error) {
    console.error("7. Fetch error:", error);
    throw error;
  }
}

export default async function Ecommerce() {
  const data = await getDashboardData();

  const metrics: MetricItem[] = [
    {
      label: "Projects",
      value: data.stats.totalProjects,
      icon: <FolderIcon />,
    },
    {
      label: "Skills",
      value: data.stats.totalSkills,
      icon: <BoxIconLine />,
    },
    {
      label: "Skill Categories",
      value: data.stats.totalSkillCategories,
      icon: <GroupIcon />,
    },
    {
      label: "Tags",
      value: data.stats.totalTags,
      icon: <GroupIcon />,
    },
    {
      label: "Certificates",
      value: data.stats.totalCertificates,
      icon: <GroupIcon />,
    },
    {
      label: "Experiences",
      value: data.stats.totalExperiences,
      icon: <GroupIcon />,
    },
  ];

  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      <div className="col-span-12 space-y-6 xl:col-span-7">
        <EcommerceMetrics items={metrics} />
        {/* <MonthlySalesChart /> */}
      </div>

      {/* <div className="col-span-12 xl:col-span-5">
        <MonthlyTarget />
      </div>

      <div className="col-span-12">
        <StatisticsChart />
      </div>

      <div className="col-span-12 xl:col-span-5">
        <DemographicCard />
      </div>

      <div className="col-span-12 xl:col-span-7">
        <RecentOrders />
      </div> */}
    </div>
  );
}
