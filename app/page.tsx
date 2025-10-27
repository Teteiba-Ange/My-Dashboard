"use client"

import React from "react"
import { Sidebar, SidebarHeader, SidebarContent, SidebarProvider } from "@/components/ui/sidebar"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend,
  PieChart, Pie, Cell 
} from "recharts"

function MySidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex flex-row gap-1.5">
          <div className="w-8 h-8 rounded-full bg-blue-500 font-bold"></div>
          <h2 className="text-lg font-semibold">E-COMMERCE</h2>
        </div>
        <div className="flex flex-row gap-1.5">
          <img src="Ellipse 36.png" alt="profile" width={45} height={20} />
          <div>
            <h1 className="font-bold">Angela Acquah</h1>
            <p>Online</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <div className="border bg-blue-500 text-white p-2 rounded-2xl mx-2">
          <h1>Overview</h1>
        </div>
        <div className="m-3 font-sans">
          <h1>Inbox</h1>
          <h1>Analytics</h1>
          <NativeSelect>
            <NativeSelectOption value={""}>Reports</NativeSelectOption>
            <NativeSelectOption value={"Earnings"}>Earnings</NativeSelectOption>
            <NativeSelectOption value={"Refunds"}>Refunds</NativeSelectOption>
          </NativeSelect>
          <h1>Orders</h1>
          <h1>Users</h1>
          <h1>Compliants</h1>
          <h1>Help</h1>
          <h1>Logout</h1>
        </div>
      </SidebarContent>
    </Sidebar>
  )
}

// Sample data
const barData = [
  { name: "Mon", orders: 400, customers: 240 },
  { name: "Tue", orders: 300, customers: 139 },
  { name: "Wed", orders: 200, customers: 980 },
  { name: "Thu", orders: 278, customers: 390 },
  { name: "Fri", orders: 189, customers: 480 },
  { name: "Sat", orders: 239, customers: 380 },
  { name: "Sun", orders: 349, customers: 430 },
]

const donutData = [
  { name: "Electronics", value: 400 },
  { name: "Fashion", value: 300 },
  { name: "Home", value: 300 },
  { name: "Other", value: 200 },
]

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"]

const chartConfig = {
  orders: { label: "Orders", color: "#4F46E5" },
  customers: { label: "Customers", color: "#60A5FA" },
} satisfies ChartConfig

export default function Page() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <MySidebar />
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold">Welcome to My Page</h1>
          <Input type="text" placeholder="search" className="w-50 h-10" />

          <div className="flex flex-row justify-around gap-180 p-5">
            <h1 className="font-extrabold text-2xl">Overview</h1>
            <NativeSelect>
              <NativeSelectOption value={"today"}>Today</NativeSelectOption>
            </NativeSelect>
          </div>

          <div className="flex flex-row gap-2">
            <Card className="w-60">
              <CardHeader>
                <CardTitle>Total Followers</CardTitle>
                <CardDescription>25,000</CardDescription>
              </CardHeader>
            </Card>
            <Card className="w-60">
              <CardHeader>
                <CardTitle>Total Customers</CardTitle>
                <CardDescription>1,000</CardDescription>
              </CardHeader>
            </Card>
            <Card className="w-60">
              <CardHeader>
                <CardTitle>Total Orders</CardTitle>
                <CardDescription>1,000</CardDescription>
              </CardHeader>
            </Card>
            <Card className="w-60">
              <CardHeader>
                <CardTitle>Total Impressions</CardTitle>
                <CardDescription>1,000</CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Charts Row */}
          <div className="flex flex-row gap-4 mt-10">
            {/* Bar Chart */}
            <Card className="flex-1 p-4">
              <CardHeader>
                <CardTitle>Weekly Performance</CardTitle>
                <CardDescription>Orders vs Customers</CardDescription>
              </CardHeader>

              <ChartContainer config={chartConfig} className="h-[200px] w-100">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Bar dataKey="orders" fill="#4F46E5" name="Orders" />
                    <Bar dataKey="customers" fill="#60A5FA" name="Customers" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>

            {/* Donut Chart */}
            <Card className="flex-1 p-1">
              <CardHeader className="flex flex-row  justify-evenly">
                <CardTitle>Sales Breakdown</CardTitle>
                <NativeSelect >
                  <NativeSelectOption value={"items"}>Items</NativeSelectOption>
                </NativeSelect>
              </CardHeader>

              <ChartContainer config={chartConfig} className="h-[300px] w-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={donutData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={100}
                      label
                    >
                      {donutData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}
