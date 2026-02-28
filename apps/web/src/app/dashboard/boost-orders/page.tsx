"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import MainLayout from "@/components/layout/main-layout";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { KpiCard } from "@/features/adboost/components/kpi-card";
import { StatusBadge } from "@/features/adboost/components/status-badge";
import { Badge } from "@/components/ui/badge";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	boostOrders,
	getCompanyById,
	getClientAdById,
} from "@/features/adboost/data/mock-data";
import type { BoostOrderStatusCategory } from "@/features/adboost/types";

// ---------------------------------------------------------------------------
// Display formatter: converts snake_case category values to Title Case
// ---------------------------------------------------------------------------
function formatCategory(value: string): string {
	return value
		.split("_")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

// ---------------------------------------------------------------------------
// Status-to-display label mapping for StatusBadge compatibility
// ---------------------------------------------------------------------------
const STATUS_DISPLAY: Record<BoostOrderStatusCategory, string> = {
	pending: "Pending",
	in_progress: "In Progress",
	completed: "Completed",
	cancelled: "Failed",
	failed: "Failed",
	partially_completed: "Partially Complete",
};

// ---------------------------------------------------------------------------
// KPI helpers
// ---------------------------------------------------------------------------
function computeWeeklyTrend(): Array<{ date: string; value: number }> {
	const weekMap = new Map<string, number>();
	for (const order of boostOrders) {
		const d = new Date(order.created_at);
		// ISO week start (Monday)
		const day = d.getDay();
		const diff = d.getDate() - day + (day === 0 ? -6 : 1);
		const weekStart = new Date(d.setDate(diff));
		const key = weekStart.toISOString().split("T")[0] ?? "";
		weekMap.set(key, (weekMap.get(key) ?? 0) + 1);
	}
	const sorted = [...weekMap.entries()].sort(([a], [b]) => a.localeCompare(b));
	return sorted.map(([date, value]) => ({ date, value }));
}

// ---------------------------------------------------------------------------
// All unique status values
// ---------------------------------------------------------------------------
const ALL_STATUSES: BoostOrderStatusCategory[] = [
	"pending",
	"in_progress",
	"completed",
	"cancelled",
	"failed",
	"partially_completed",
];

const STATUS_COLORS: Record<string, string> = {
	pending: "#f59e0b",
	in_progress: "#3b82f6",
	completed: "#10b981",
	cancelled: "#6b7280",
	failed: "#ef4444",
	partially_completed: "#f97316",
};

// ---------------------------------------------------------------------------
// Page Header
// ---------------------------------------------------------------------------
function PageHeader() {
	return (
		<div className="sticky top-0 z-10 flex h-[45px] flex-shrink-0 items-center justify-between border-border border-b px-4 py-2 lg:px-6">
			<div className="flex items-center gap-2">
				<SidebarTrigger />
				<h1 className="font-medium text-[13px]">Boost Orders</h1>
			</div>
			<Button size="sm" disabled>
				New Order
			</Button>
		</div>
	);
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------
export default function BoostOrdersPage() {
	const [statusFilter, setStatusFilter] = useState<string>("all");

	const filteredOrders = useMemo(() => {
		if (statusFilter === "all") return boostOrders;
		return boostOrders.filter(
			(o) => o.status_category_id === statusFilter,
		);
	}, [statusFilter]);

	// KPI 1: Orders awaiting fulfillment
	const awaitingFulfillment = boostOrders.filter(
		(o) => o.status_category_id !== "completed",
	).length;

	// KPI 2: Status breakdown
	const statusBreakdown = ALL_STATUSES.map((status) => ({
		label: formatCategory(status),
		value: boostOrders.filter((o) => o.status_category_id === status).length,
		color: STATUS_COLORS[status] ?? "#6b7280",
	})).filter((item) => item.value > 0);

	// KPI 3: Weekly trend
	const weeklyTrend = computeWeeklyTrend();
	const avgPerWeek =
		weeklyTrend.length > 0
			? Math.round(
					weeklyTrend.reduce((sum, w) => sum + w.value, 0) /
						weeklyTrend.length,
				)
			: 0;

	return (
		<MainLayout headers={[<PageHeader key="header" />]}>
			<div className="space-y-6 p-4 lg:p-6">
				{/* KPI Cards */}
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<KpiCard
						mode="single"
						title="Orders Awaiting Fulfillment"
						value={awaitingFulfillment}
						subtitle={`of ${boostOrders.length} total orders`}
					/>
					<KpiCard
						mode="status"
						title="Order Status Breakdown"
						items={statusBreakdown}
						total={boostOrders.length}
					/>
					<KpiCard
						mode="trend"
						title="Orders Placed per Week"
						value={`~${avgPerWeek}/wk`}
						data={weeklyTrend}
						color="#3b82f6"
						subtitle={`${weeklyTrend.length} weeks tracked`}
					/>
				</div>

				{/* Filter */}
				<div className="flex items-center gap-3">
					<span className="text-muted-foreground text-xs font-medium">
						Filter by status:
					</span>
					<Select value={statusFilter} onValueChange={setStatusFilter}>
						<SelectTrigger size="sm" className="w-[180px]">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">All Statuses</SelectItem>
							{ALL_STATUSES.map((status) => (
								<SelectItem key={status} value={status}>
									{formatCategory(status)}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					<span className="text-muted-foreground text-xs">
						{filteredOrders.length} order
						{filteredOrders.length !== 1 ? "s" : ""}
					</span>
				</div>

				{/* Data Table */}
				<div className="overflow-x-auto rounded-lg border">
					<table className="w-full text-sm">
						<thead>
							<tr className="border-b bg-muted/50">
								<th className="px-4 py-2.5 text-left font-medium text-muted-foreground text-xs">
									Order #
								</th>
								<th className="px-4 py-2.5 text-left font-medium text-muted-foreground text-xs">
									Company
								</th>
								<th className="px-4 py-2.5 text-left font-medium text-muted-foreground text-xs">
									Ad
								</th>
								<th className="px-4 py-2.5 text-left font-medium text-muted-foreground text-xs">
									Engagement Type
								</th>
								<th className="px-4 py-2.5 text-right font-medium text-muted-foreground text-xs">
									Comments
								</th>
								<th className="px-4 py-2.5 text-left font-medium text-muted-foreground text-xs">
									Status
								</th>
							</tr>
						</thead>
						<tbody>
							{filteredOrders.map((order) => {
								const company = getCompanyById(order.company_id);
								const ad = getClientAdById(order.client_ad_id);

								return (
									<tr
										key={order.id}
										className="border-b transition-colors hover:bg-muted/30"
									>
										<td className="px-4 py-2.5">
											<Link
												href={`/dashboard/boost-orders/${order.id}`}
												className="font-medium text-primary hover:underline"
											>
												{order.order_number}
											</Link>
										</td>
										<td className="px-4 py-2.5 text-muted-foreground">
											{company?.full_name ?? "\u2014"}
										</td>
										<td className="max-w-[160px] truncate px-4 py-2.5 text-muted-foreground">
											{ad?.product_type ?? "\u2014"}
										</td>
										<td className="px-4 py-2.5">
											<Badge variant="outline" className="text-xs">
												{formatCategory(
													order.engagement_type_category_id,
												)}
											</Badge>
										</td>
										<td className="px-4 py-2.5 text-right tabular-nums">
											{order.comments_requested}
										</td>
										<td className="px-4 py-2.5">
											<StatusBadge
												status={
													STATUS_DISPLAY[
														order.status_category_id
													]
												}
											/>
										</td>
									</tr>
								);
							})}
							{filteredOrders.length === 0 && (
								<tr>
									<td
										colSpan={6}
										className="px-4 py-8 text-center text-muted-foreground"
									>
										No orders match the selected filter.
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</div>
		</MainLayout>
	);
}
