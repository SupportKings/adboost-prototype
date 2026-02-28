"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

import MainLayout from "@/components/layout/main-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { profiles } from "@/features/adboost/data/mock-data";
import type { ProfileStatusCategory } from "@/features/adboost/types";

// ---------------------------------------------------------------------------
// Display formatter: snake_case → Title Case
// ---------------------------------------------------------------------------
function formatCategory(value: string): string {
	return value
		.split("_")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

// ---------------------------------------------------------------------------
// StatusBadge-compatible display names
// ---------------------------------------------------------------------------
const STATUS_DISPLAY: Record<ProfileStatusCategory, string> = {
	active: "Active",
	warming: "Warming Up",
	cooldown: "Cooldown",
	banned: "Banned",
	retired: "Low",
};

// ---------------------------------------------------------------------------
// KPI computations
// ---------------------------------------------------------------------------
const needsAttentionCount = profiles.filter(
	(p) =>
		p.status_category_id === "warming" ||
		p.status_category_id === "cooldown" ||
		p.status_category_id === "banned",
).length;

const statusBreakdown: Array<{
	label: string;
	value: number;
	color: string;
}> = [
	{
		label: "Active",
		value: profiles.filter((p) => p.status_category_id === "active").length,
		color: "#10b981",
	},
	{
		label: "Warming",
		value: profiles.filter((p) => p.status_category_id === "warming").length,
		color: "#3b82f6",
	},
	{
		label: "Cooldown",
		value: profiles.filter((p) => p.status_category_id === "cooldown").length,
		color: "#f97316",
	},
	{
		label: "Banned",
		value: profiles.filter((p) => p.status_category_id === "banned").length,
		color: "#ef4444",
	},
	{
		label: "Retired",
		value: profiles.filter((p) => p.status_category_id === "retired").length,
		color: "#6b7280",
	},
];

// Fake weekly banned trend data
const bannedTrend = [
	{ date: "W1", value: 0 },
	{ date: "W2", value: 1 },
	{ date: "W3", value: 0 },
	{ date: "W4", value: 2 },
	{ date: "W5", value: 1 },
	{ date: "W6", value: 3 },
	{ date: "W7", value: 1 },
	{ date: "W8", value: 2 },
];

const totalBannedThisWeek =
	bannedTrend.length > 0
		? bannedTrend[bannedTrend.length - 1].value
		: 0;

// ---------------------------------------------------------------------------
// Filter options
// ---------------------------------------------------------------------------
const ALL_STATUSES = "all";
const statusOptions: Array<{ label: string; value: string }> = [
	{ label: "All Statuses", value: ALL_STATUSES },
	{ label: "Active", value: "active" },
	{ label: "Warming", value: "warming" },
	{ label: "Cooldown", value: "cooldown" },
	{ label: "Banned", value: "banned" },
	{ label: "Retired", value: "retired" },
];

// ---------------------------------------------------------------------------
// Header
// ---------------------------------------------------------------------------
function PageHeader() {
	return (
		<div className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center justify-between border-border border-b px-4 py-2 lg:px-6">
			<div className="flex items-center gap-2">
				<SidebarTrigger />
				<h1 className="font-medium text-[13px]">Profiles</h1>
			</div>
			<Button size="sm" disabled>
				<Plus className="mr-1 size-3.5" />
				Add Profile
			</Button>
		</div>
	);
}

// ---------------------------------------------------------------------------
// Usage bar component
// ---------------------------------------------------------------------------
function UsageBar({
	current,
	max,
}: {
	current: number;
	max: number;
}) {
	const pct = Math.min((current / max) * 100, 100);
	const isOver = current >= max;
	const isWarning = pct >= 80 && !isOver;

	return (
		<div className="flex items-center gap-2">
			<div className="h-1.5 w-16 rounded-full bg-muted">
				<div
					className={`h-full rounded-full transition-all ${
						isOver
							? "bg-red-500"
							: isWarning
								? "bg-amber-500"
								: "bg-emerald-500"
					}`}
					style={{ width: `${pct}%` }}
				/>
			</div>
			<span
				className={`text-xs tabular-nums ${
					isOver
						? "font-semibold text-red-600 dark:text-red-400"
						: ""
				}`}
			>
				{current}
			</span>
		</div>
	);
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function ProfilesPage() {
	const [statusFilter, setStatusFilter] = useState<string>(ALL_STATUSES);

	const filtered =
		statusFilter === ALL_STATUSES
			? profiles
			: profiles.filter((p) => p.status_category_id === statusFilter);

	return (
		<MainLayout headers={[<PageHeader key="header" />]}>
			<div className="space-y-6 p-4 lg:p-6">
				{/* KPI Cards */}
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<KpiCard
						mode="single"
						title="Profiles Needing Attention"
						value={needsAttentionCount}
						subtitle="Warming, cooldown, or banned"
					/>
					<KpiCard
						mode="status"
						title="Profile Status Breakdown"
						items={statusBreakdown}
					/>
					<KpiCard
						mode="trend"
						title="Banned Profiles per Week"
						value={totalBannedThisWeek}
						data={bannedTrend}
						color="#ef4444"
						subtitle="Current week"
					/>
				</div>

				{/* Filter */}
				<div className="flex items-center gap-3">
					<Select
						value={statusFilter}
						onValueChange={setStatusFilter}
					>
						<SelectTrigger size="sm" className="w-[160px]">
							<SelectValue placeholder="Filter by status" />
						</SelectTrigger>
						<SelectContent>
							{statusOptions.map((opt) => (
								<SelectItem key={opt.value} value={opt.value}>
									{opt.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>

					<span className="text-muted-foreground text-xs">
						{filtered.length} profile{filtered.length !== 1 ? "s" : ""}
					</span>
				</div>

				{/* Data Table */}
				<div className="overflow-x-auto rounded-lg border">
					<table className="w-full text-sm">
						<thead>
							<tr className="border-b bg-muted/50 text-left">
								<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
									Profile Name
								</th>
								<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
									Status
								</th>
								<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
									Gender
								</th>
								<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
									Location
								</th>
								<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
									Actions (24h)
								</th>
								<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
									Max Daily
								</th>
							</tr>
						</thead>
						<tbody>
							{filtered.map((profile) => (
								<tr
									key={profile.id}
									className="border-b transition-colors last:border-b-0 hover:bg-muted/30"
								>
									<td className="px-4 py-2.5">
										<Link
											href={`/dashboard/profiles/${profile.id}`}
											className="font-medium text-sm hover:underline"
										>
											{profile.profile_name}
										</Link>
									</td>
									<td className="px-4 py-2.5">
										<StatusBadge
											status={STATUS_DISPLAY[profile.status_category_id]}
										/>
									</td>
									<td className="px-4 py-2.5">
										<Badge variant="outline">
											{formatCategory(profile.gender_category_id)}
										</Badge>
									</td>
									<td className="px-4 py-2.5">
										<Badge variant="outline">
											{formatCategory(profile.location_category_id)}
										</Badge>
									</td>
									<td className="px-4 py-2.5">
										<UsageBar
											current={profile.actions_last_24h}
											max={profile.max_daily_actions}
										/>
									</td>
									<td className="px-4 py-2.5 tabular-nums text-muted-foreground">
										{profile.max_daily_actions}
									</td>
								</tr>
							))}
							{filtered.length === 0 && (
								<tr>
									<td
										colSpan={6}
										className="px-4 py-8 text-center text-muted-foreground"
									>
										No profiles match the selected filter.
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
