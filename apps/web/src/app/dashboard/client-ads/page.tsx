"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, Plus, Search } from "lucide-react";

import MainLayout from "@/components/layout/main-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { KpiCard } from "@/features/adboost/components/kpi-card";
import { StatusBadge } from "@/features/adboost/components/status-badge";
import {
	clientAds,
	boostOrders,
	getCompanyById,
} from "@/features/adboost/data/mock-data";

/** Convert snake_case status to Title Case for display */
function formatStatus(value: string): string {
	return value
		.split("_")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

// -- KPI computations --------------------------------------------------------

// 1. Active Ads Without Orders
const activeAdIds = new Set(
	clientAds
		.filter((ad) => ad.status_category_id === "active")
		.map((ad) => ad.id),
);
const adIdsWithOrders = new Set(boostOrders.map((bo) => bo.client_ad_id));
const activeAdsWithoutOrders = [...activeAdIds].filter(
	(id) => !adIdsWithOrders.has(id),
).length;

// 2. Ad Status Breakdown
const statusCounts = clientAds.reduce<Record<string, number>>((acc, ad) => {
	acc[ad.status_category_id] = (acc[ad.status_category_id] || 0) + 1;
	return acc;
}, {});

const statusColorMap: Record<string, string> = {
	active: "#10b981",
	paused: "#f97316",
	completed: "#6b7280",
	flagged: "#ef4444",
	archived: "#94a3b8",
};

const statusItems = Object.entries(statusCounts).map(([status, count]) => ({
	label: formatStatus(status),
	value: count,
	color: statusColorMap[status] || "#6b7280",
}));

// 3. New Ads per Week (trend sparkline)
const weeklyAdTrend = [
	{ date: "W1", value: 6 },
	{ date: "W2", value: 9 },
	{ date: "W3", value: 4 },
	{ date: "W4", value: 11 },
	{ date: "W5", value: 8 },
	{ date: "W6", value: 7 },
	{ date: "W7", value: 12 },
	{ date: "W8", value: 10 },
];

const avgAdsPerWeek = Math.round(
	weeklyAdTrend.reduce((s, w) => s + w.value, 0) / weeklyAdTrend.length,
);

// -- Unique niche values for filter -----------------------------------------------

const allNiches = Array.from(
	new Set(clientAds.map((ad) => ad.niche_category_id)),
).sort();

// -- Page Header ---------------------------------------------------------------

function PageHeader() {
	return (
		<div className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center justify-between border-border border-b px-4 py-2 lg:px-6">
			<div className="flex items-center gap-2">
				<SidebarTrigger />
				<h1 className="font-medium text-[13px]">Client Ads</h1>
			</div>
			<Button size="sm" disabled className="h-7 gap-1.5 text-xs">
				<Plus className="h-3.5 w-3.5" />
				Add Ad
			</Button>
		</div>
	);
}

// -- Truncated URL helper ------------------------------------------------------

function TruncatedUrl({ url }: { url: string }) {
	const display =
		url.length > 45 ? `${url.slice(0, 42)}...` : url;
	return (
		<a
			href={url}
			target="_blank"
			rel="noopener noreferrer"
			className="inline-flex items-center gap-1 text-blue-600 hover:underline dark:text-blue-400"
			onClick={(e) => e.stopPropagation()}
		>
			<span className="truncate max-w-[200px]">{display}</span>
			<ExternalLink className="h-3 w-3 shrink-0" />
		</a>
	);
}

// -- Main Page Component -------------------------------------------------------

export default function ClientAdsPage() {
	const [search, setSearch] = useState("");
	const [nicheFilter, setNicheFilter] = useState("all");
	const router = useRouter();

	const filtered = clientAds.filter((ad) => {
		const matchesSearch = ad.product_type
			.toLowerCase()
			.includes(search.toLowerCase());
		const matchesNiche =
			nicheFilter === "all" || ad.niche_category_id === nicheFilter;
		return matchesSearch && matchesNiche;
	});

	return (
		<MainLayout headers={[<PageHeader key="header" />]}>
			<div className="space-y-6 p-6">
				{/* KPI Cards */}
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<KpiCard
						mode="single"
						title="Active Ads Without Orders"
						value={activeAdsWithoutOrders}
						subtitle="Active ads with no boost orders"
					/>
					<KpiCard
						mode="status"
						title="Ad Status Breakdown"
						items={statusItems}
					/>
					<KpiCard
						mode="trend"
						title="New Ads per Week"
						value={`${avgAdsPerWeek}/wk`}
						data={weeklyAdTrend}
						subtitle="Average over last 8 weeks"
					/>
				</div>

				{/* Search & Filter */}
				<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
					<div className="relative max-w-sm flex-1">
						<Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							placeholder="Search by product type..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="pl-9"
						/>
					</div>
					<select
						value={nicheFilter}
						onChange={(e) => setNicheFilter(e.target.value)}
						className="h-9 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
					>
						<option value="all">All Niches</option>
						{allNiches.map((niche) => (
							<option key={niche} value={niche}>
								{formatStatus(niche)}
							</option>
						))}
					</select>
				</div>

				{/* Data Table */}
				<div className="overflow-x-auto rounded-lg border">
					<table className="w-full text-sm">
						<thead>
							<tr className="border-b bg-muted/50">
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Company
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Ad URL
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Product
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Niche
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Status
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Monitoring
								</th>
							</tr>
						</thead>
						<tbody>
							{filtered.map((ad) => {
								const company = getCompanyById(ad.company_id);
								return (
									<tr
										key={ad.id}
										className="cursor-pointer border-b transition-colors hover:bg-muted/50"
										onClick={() =>
											router.push(`/dashboard/client-ads/${ad.id}`)
										}
									>
										<td className="px-4 py-3 font-medium">
											<Link
												href={`/dashboard/companies/${ad.company_id}`}
												className="hover:underline"
												onClick={(e) => e.stopPropagation()}
											>
												{company?.full_name ?? "Unknown"}
											</Link>
										</td>
										<td className="px-4 py-3">
											<TruncatedUrl url={ad.ad_url} />
										</td>
										<td className="px-4 py-3 text-muted-foreground">
											{ad.product_type}
										</td>
										<td className="px-4 py-3">
											<Badge variant="outline">
												{formatStatus(ad.niche_category_id)}
											</Badge>
										</td>
										<td className="px-4 py-3">
											<StatusBadge
												status={formatStatus(ad.status_category_id)}
											/>
										</td>
										<td className="px-4 py-3">
											<StatusBadge
												status={ad.monitoring_enabled ? "Yes" : "No"}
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
										No client ads match your search.
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>

				<p className="text-muted-foreground text-xs">
					Showing {filtered.length} of {clientAds.length} client ads
				</p>
			</div>
		</MainLayout>
	);
}
