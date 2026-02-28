"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Search } from "lucide-react";

import MainLayout from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { KpiCard } from "@/features/adboost/components/kpi-card";
import { StatusBadge } from "@/features/adboost/components/status-badge";
import { companies } from "@/features/adboost/data/mock-data";

/** Convert snake_case status to Title Case for display */
function formatStatus(value: string): string {
	return value
		.split("_")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

// ── KPI computations ──────────────────────────────────────────

const pendingOnboarding = companies.filter(
	(c) => c.status_category_id !== "active",
).length;

const statusCounts = companies.reduce<Record<string, number>>((acc, c) => {
	acc[c.status_category_id] = (acc[c.status_category_id] || 0) + 1;
	return acc;
}, {});

const statusColorMap: Record<string, string> = {
	active: "#10b981",
	onboarding: "#f59e0b",
	inactive: "#6b7280",
	suspended: "#ef4444",
	churned: "#dc2626",
};

const statusItems = Object.entries(statusCounts).map(([status, count]) => ({
	label: formatStatus(status),
	value: count,
	color: statusColorMap[status] || "#6b7280",
}));

// Fake weekly trend data for "New Companies per Week"
const weeklyTrend = [
	{ date: "W1", value: 3 },
	{ date: "W2", value: 5 },
	{ date: "W3", value: 2 },
	{ date: "W4", value: 7 },
	{ date: "W5", value: 4 },
	{ date: "W6", value: 6 },
	{ date: "W7", value: 8 },
	{ date: "W8", value: 5 },
];

const avgPerWeek = Math.round(
	weeklyTrend.reduce((s, w) => s + w.value, 0) / weeklyTrend.length,
);

// ── Page Header ───────────────────────────────────────────────

function PageHeader() {
	return (
		<div className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center justify-between border-border border-b px-4 py-2 lg:px-6">
			<div className="flex items-center gap-2">
				<SidebarTrigger />
				<h1 className="font-medium text-[13px]">Companies</h1>
			</div>
			<Button size="sm" disabled className="h-7 gap-1.5 text-xs">
				<Plus className="h-3.5 w-3.5" />
				Add Company
			</Button>
		</div>
	);
}

// ── Main Page Component ───────────────────────────────────────

export default function CompaniesPage() {
	const [search, setSearch] = useState("");
	const router = useRouter();

	const filtered = companies.filter((c) =>
		c.full_name.toLowerCase().includes(search.toLowerCase()),
	);

	return (
		<MainLayout headers={[<PageHeader key="header" />]}>
			<div className="space-y-6 p-6">
				{/* KPI Cards */}
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<KpiCard
						mode="single"
						title="Pending Onboarding"
						value={pendingOnboarding}
						subtitle="Companies not yet active"
					/>
					<KpiCard
						mode="status"
						title="Company Status Breakdown"
						items={statusItems}
					/>
					<KpiCard
						mode="trend"
						title="New Companies per Week"
						value={`${avgPerWeek}/wk`}
						data={weeklyTrend}
						subtitle="Average over last 8 weeks"
					/>
				</div>

				{/* Search filter */}
				<div className="relative max-w-sm">
					<Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
					<Input
						placeholder="Search companies..."
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						className="pl-9"
					/>
				</div>

				{/* Data Table */}
				<div className="overflow-x-auto rounded-lg border">
					<table className="w-full text-sm">
						<thead>
							<tr className="border-b bg-muted/50">
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Company Name
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Email
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Status
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Source
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Meta Connected
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Client
								</th>
							</tr>
						</thead>
						<tbody>
							{filtered.map((company) => (
								<tr
									key={company.id}
									className="cursor-pointer border-b transition-colors hover:bg-muted/50"
									onClick={() =>
										router.push(`/dashboard/companies/${company.id}`)
									}
								>
									<td className="px-4 py-3 font-medium">
										<Link
											href={`/dashboard/companies/${company.id}`}
											className="hover:underline"
											onClick={(e) => e.stopPropagation()}
										>
											{company.full_name}
										</Link>
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{company.email}
									</td>
									<td className="px-4 py-3">
										<StatusBadge
											status={formatStatus(company.status_category_id)}
										/>
									</td>
									<td className="px-4 py-3">
										<StatusBadge
											status={formatStatus(company.source_category_id)}
											showDot={false}
										/>
									</td>
									<td className="px-4 py-3">
										<StatusBadge
											status={company.meta_account_connected ? "Yes" : "No"}
										/>
									</td>
									<td className="px-4 py-3">
										<StatusBadge
											status={company.is_client ? "Yes" : "No"}
										/>
									</td>
								</tr>
							))}
							{filtered.length === 0 && (
								<tr>
									<td
										colSpan={6}
										className="px-4 py-8 text-center text-muted-foreground"
									>
										No companies match your search.
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>

				<p className="text-muted-foreground text-xs">
					Showing {filtered.length} of {companies.length} companies
				</p>
			</div>
		</MainLayout>
	);
}
