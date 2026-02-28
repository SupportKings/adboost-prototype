"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Search } from "lucide-react";

import MainLayout from "@/components/layout/main-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { KpiCard } from "@/features/adboost/components/kpi-card";
import { StatusBadge } from "@/features/adboost/components/status-badge";
import {
	requests,
	getCompanyById,
} from "@/features/adboost/data/mock-data";

// ── Helpers ──────────────────────────────────────────────────

/** Convert snake_case status to Title Case for display */
function formatStatus(value: string): string {
	return value
		.split("_")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

/** Map priority to a StatusBadge-friendly display string */
function formatPriority(priority: string): string {
	const map: Record<string, string> = {
		urgent: "Urgent",
		high: "High",
		medium: "Normal",
		low: "Low",
	};
	return map[priority] ?? formatStatus(priority);
}

/** Truncate text to a max length, appending ellipsis if needed */
function truncate(text: string, maxLength: number): string {
	if (text.length <= maxLength) return text;
	return `${text.slice(0, maxLength)}...`;
}

// ── KPI Computations ─────────────────────────────────────────

const openRequests = requests.filter(
	(r) =>
		r.status_category_id !== "resolved" &&
		r.status_category_id !== "closed",
).length;

const statusCounts = requests.reduce<Record<string, number>>((acc, r) => {
	acc[r.status_category_id] = (acc[r.status_category_id] || 0) + 1;
	return acc;
}, {});

const statusColorMap: Record<string, string> = {
	open: "#f59e0b",
	in_progress: "#3b82f6",
	waiting_on_client: "#8b5cf6",
	resolved: "#10b981",
	closed: "#6b7280",
};

const statusItems = Object.entries(statusCounts).map(([status, count]) => ({
	label: formatStatus(status),
	value: count,
	color: statusColorMap[status] || "#6b7280",
}));

// Fake weekly trend data for "New Requests per Week"
const weeklyTrend = [
	{ date: "W1", value: 4 },
	{ date: "W2", value: 6 },
	{ date: "W3", value: 3 },
	{ date: "W4", value: 8 },
	{ date: "W5", value: 5 },
	{ date: "W6", value: 7 },
	{ date: "W7", value: 9 },
	{ date: "W8", value: 6 },
];

const avgPerWeek = Math.round(
	weeklyTrend.reduce((s, w) => s + w.value, 0) / weeklyTrend.length,
);

// ── Unique values for filters ────────────────────────────────

const allStatuses = Array.from(
	new Set(requests.map((r) => r.status_category_id)),
);
const allPriorities = Array.from(
	new Set(requests.map((r) => r.priority_category_id)),
);

// ── Page Header ──────────────────────────────────────────────

function PageHeader() {
	return (
		<div className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center justify-between border-border border-b px-4 py-2 lg:px-6">
			<div className="flex items-center gap-2">
				<SidebarTrigger />
				<h1 className="font-medium text-[13px]">Requests</h1>
			</div>
			<Button size="sm" disabled className="h-7 gap-1.5 text-xs">
				<Plus className="h-3.5 w-3.5" />
				New Request
			</Button>
		</div>
	);
}

// ── Main Page Component ──────────────────────────────────────

export default function RequestsPage() {
	const [search, setSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [priorityFilter, setPriorityFilter] = useState("all");
	const router = useRouter();

	const filtered = requests.filter((r) => {
		const matchesSearch =
			r.title.toLowerCase().includes(search.toLowerCase()) ||
			r.request_number.toLowerCase().includes(search.toLowerCase());
		const matchesStatus =
			statusFilter === "all" || r.status_category_id === statusFilter;
		const matchesPriority =
			priorityFilter === "all" || r.priority_category_id === priorityFilter;
		return matchesSearch && matchesStatus && matchesPriority;
	});

	return (
		<MainLayout headers={[<PageHeader key="header" />]}>
			<div className="space-y-6 p-6">
				{/* KPI Cards */}
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<KpiCard
						mode="single"
						title="Open Requests"
						value={openRequests}
						subtitle="Not resolved or closed"
					/>
					<KpiCard
						mode="status"
						title="Request Status Breakdown"
						items={statusItems}
					/>
					<KpiCard
						mode="trend"
						title="New Requests per Week"
						value={`${avgPerWeek}/wk`}
						data={weeklyTrend}
						subtitle="Average over last 8 weeks"
					/>
				</div>

				{/* Search + Filters */}
				<div className="flex flex-wrap items-center gap-3">
					<div className="relative max-w-sm flex-1">
						<Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							placeholder="Search requests..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="pl-9"
						/>
					</div>
					<Select value={statusFilter} onValueChange={setStatusFilter}>
						<SelectTrigger className="w-[180px]">
							<SelectValue placeholder="All Statuses" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">All Statuses</SelectItem>
							{allStatuses.map((status) => (
								<SelectItem key={status} value={status}>
									{formatStatus(status)}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					<Select value={priorityFilter} onValueChange={setPriorityFilter}>
						<SelectTrigger className="w-[180px]">
							<SelectValue placeholder="All Priorities" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">All Priorities</SelectItem>
							{allPriorities.map((priority) => (
								<SelectItem key={priority} value={priority}>
									{formatPriority(priority)}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>

				{/* Data Table */}
				<div className="overflow-x-auto rounded-lg border">
					<table className="w-full text-sm">
						<thead>
							<tr className="border-b bg-muted/50">
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Request #
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Company
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Title
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Type
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Priority
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Status
								</th>
							</tr>
						</thead>
						<tbody>
							{filtered.map((request) => {
								const company = getCompanyById(request.company_id);
								return (
									<tr
										key={request.id}
										className="cursor-pointer border-b transition-colors hover:bg-muted/50"
										onClick={() =>
											router.push(`/dashboard/requests/${request.id}`)
										}
									>
										<td className="px-4 py-3 font-medium">
											<Link
												href={`/dashboard/requests/${request.id}`}
												className="hover:underline"
												onClick={(e) => e.stopPropagation()}
											>
												{request.request_number}
											</Link>
										</td>
										<td className="px-4 py-3">
											<Link
												href={`/dashboard/companies/${request.company_id}`}
												className="text-muted-foreground hover:underline"
												onClick={(e) => e.stopPropagation()}
											>
												{company?.full_name ?? request.company_id}
											</Link>
										</td>
										<td className="px-4 py-3 text-muted-foreground">
											{truncate(request.title, 50)}
										</td>
										<td className="px-4 py-3">
											<Badge variant="outline" className="text-xs">
												{formatStatus(request.request_type_category_id)}
											</Badge>
										</td>
										<td className="px-4 py-3">
											<StatusBadge
												status={formatPriority(request.priority_category_id)}
											/>
										</td>
										<td className="px-4 py-3">
											<StatusBadge
												status={formatStatus(request.status_category_id)}
											/>
										</td>
									</tr>
								);
							})}
							{filtered.length === 0 && (
								<tr>
									<td
										colSpan={6}
										className="px-4 py-8 text-center text-muted-foreground"
									>
										No requests match your filters.
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>

				<p className="text-muted-foreground text-xs">
					Showing {filtered.length} of {requests.length} requests
				</p>
			</div>
		</MainLayout>
	);
}
