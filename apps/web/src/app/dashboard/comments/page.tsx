"use client";

import { useMemo, useState } from "react";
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
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { KpiCard } from "@/features/adboost/components/kpi-card";
import { StatusBadge } from "@/features/adboost/components/status-badge";
import {
	comments,
	getClientAdById,
	getProfileById,
} from "@/features/adboost/data/mock-data";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Converts snake_case category values to Title Case for display. */
function formatCategory(value: string): string {
	return value
		.split("_")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

/** Truncate text to a given length, appending ellipsis when needed. */
function truncate(text: string, maxLength: number): string {
	if (text.length <= maxLength) return text;
	return `${text.slice(0, maxLength)}...`;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const PAGE_SIZE = 25;

const SOURCE_OPTIONS = ["all", "scheduled", "monitored", "response"] as const;
const STATUS_OPTIONS = [
	"all",
	"pending",
	"posted",
	"failed",
	"hidden",
	"deleted",
	"flagged",
] as const;

// ---------------------------------------------------------------------------
// KPI helpers
// ---------------------------------------------------------------------------

function computeKpis() {
	const awaitingPosting = comments.filter(
		(c) => c.status_category_id !== "posted",
	).length;

	// Status breakdown
	const statusCounts: Record<string, number> = {};
	for (const c of comments) {
		const label = formatCategory(c.status_category_id);
		statusCounts[label] = (statusCounts[label] ?? 0) + 1;
	}

	const STATUS_COLORS_MAP: Record<string, string> = {
		Posted: "#10b981",
		Pending: "#f59e0b",
		Failed: "#ef4444",
		Hidden: "#6b7280",
		Deleted: "#6b7280",
		Flagged: "#f97316",
	};

	const statusItems = Object.entries(statusCounts).map(([label, value]) => ({
		label,
		value,
		color: STATUS_COLORS_MAP[label] ?? "#8b5cf6",
	}));

	// Comments posted per day (last 14 days trend)
	const postedComments = comments.filter(
		(c) => c.status_category_id === "posted",
	);
	const dateCounts: Record<string, number> = {};
	for (const c of postedComments) {
		const date = c.created_at.split("T")[0];
		if (date) {
			dateCounts[date] = (dateCounts[date] ?? 0) + 1;
		}
	}

	const sortedDates = Object.keys(dateCounts).sort();
	const last14 = sortedDates.slice(-14);
	const trendData = last14.map((date) => ({
		date,
		value: dateCounts[date] ?? 0,
	}));

	const totalPostedLast14 = trendData.reduce((sum, d) => sum + d.value, 0);
	const avgPerDay =
		trendData.length > 0
			? Math.round(totalPostedLast14 / trendData.length)
			: 0;

	return { awaitingPosting, statusItems, trendData, avgPerDay };
}

// ---------------------------------------------------------------------------
// Page Header
// ---------------------------------------------------------------------------

function PageHeader() {
	return (
		<div className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center justify-between border-border border-b px-4 py-2 lg:px-6">
			<div className="flex items-center gap-2">
				<SidebarTrigger />
				<h1 className="font-medium text-[13px]">Comments</h1>
			</div>
			<Button size="sm" disabled className="h-7 gap-1.5 text-xs">
				<Plus className="h-3.5 w-3.5" />
				New Comment
			</Button>
		</div>
	);
}

// ---------------------------------------------------------------------------
// Main Page Component
// ---------------------------------------------------------------------------

export default function CommentsPage() {
	const [page, setPage] = useState(0);
	const [sourceFilter, setSourceFilter] = useState<string>("all");
	const [statusFilter, setStatusFilter] = useState<string>("all");

	const kpis = useMemo(() => computeKpis(), []);

	const filtered = useMemo(() => {
		return comments.filter((c) => {
			if (sourceFilter !== "all" && c.source_type_category_id !== sourceFilter)
				return false;
			if (statusFilter !== "all" && c.status_category_id !== statusFilter)
				return false;
			return true;
		});
	}, [sourceFilter, statusFilter]);

	const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
	const pageData = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

	// Reset to first page when filters change
	const handleSourceChange = (value: string) => {
		setSourceFilter(value);
		setPage(0);
	};

	const handleStatusChange = (value: string) => {
		setStatusFilter(value);
		setPage(0);
	};

	return (
		<MainLayout headers={[<PageHeader key="header" />]}>
			<div className="space-y-6 p-6">
				{/* KPI Cards */}
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<KpiCard
						mode="single"
						title="Comments Awaiting Posting"
						value={kpis.awaitingPosting}
						subtitle={`of ${comments.length} total comments`}
					/>
					<KpiCard
						mode="status"
						title="Comment Status Breakdown"
						items={kpis.statusItems}
					/>
					<KpiCard
						mode="trend"
						title="Comments Posted per Day"
						value={kpis.avgPerDay}
						data={kpis.trendData}
						color="#10b981"
						subtitle="avg per day (last 14 days)"
					/>
				</div>

				{/* Filters */}
				<div className="flex flex-wrap items-center gap-3">
					<div className="flex items-center gap-2">
						<span className="text-muted-foreground text-xs font-medium">
							Source Type
						</span>
						<Select value={sourceFilter} onValueChange={handleSourceChange}>
							<SelectTrigger size="sm">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{SOURCE_OPTIONS.map((opt) => (
									<SelectItem key={opt} value={opt}>
										{opt === "all" ? "All Sources" : formatCategory(opt)}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
					<div className="flex items-center gap-2">
						<span className="text-muted-foreground text-xs font-medium">
							Status
						</span>
						<Select value={statusFilter} onValueChange={handleStatusChange}>
							<SelectTrigger size="sm">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{STATUS_OPTIONS.map((opt) => (
									<SelectItem key={opt} value={opt}>
										{opt === "all" ? "All Statuses" : formatCategory(opt)}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
					<span className="text-muted-foreground text-xs">
						{filtered.length} result{filtered.length !== 1 ? "s" : ""}
					</span>
				</div>

				{/* Data Table */}
				<div className="rounded-md border">
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead className="text-xs">Ad</TableHead>
								<TableHead className="text-xs">Profile</TableHead>
								<TableHead className="text-xs">Source</TableHead>
								<TableHead className="text-xs">Comment</TableHead>
								<TableHead className="text-xs">Status</TableHead>
								<TableHead className="text-xs">Sentiment</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{pageData.map((comment) => {
								const ad = getClientAdById(comment.client_ad_id);
								const profile = comment.profile_id
									? getProfileById(comment.profile_id)
									: null;

								return (
									<TableRow
										key={comment.id}
										className="cursor-pointer hover:bg-muted/50"
									>
										<TableCell className="text-xs">
											<Link
												href={`/dashboard/client-ads/${comment.client_ad_id}`}
												className="text-blue-600 hover:underline dark:text-blue-400"
												onClick={(e) => e.stopPropagation()}
											>
												{ad?.product_type ?? comment.client_ad_id}
											</Link>
										</TableCell>
										<TableCell className="text-xs">
											{profile ? (
												<Link
													href={`/dashboard/profiles/${comment.profile_id}`}
													className="text-blue-600 hover:underline dark:text-blue-400"
													onClick={(e) => e.stopPropagation()}
												>
													{profile.profile_name}
												</Link>
											) : (
												<span className="text-muted-foreground">&mdash;</span>
											)}
										</TableCell>
										<TableCell className="text-xs">
											<Badge variant="outline" className="text-[10px]">
												{formatCategory(comment.source_type_category_id)}
											</Badge>
										</TableCell>
										<TableCell className="max-w-[280px] text-xs">
											<Link
												href={`/dashboard/comments/${comment.id}`}
												className="hover:underline"
											>
												{truncate(comment.comment_text, 60)}
											</Link>
										</TableCell>
										<TableCell className="text-xs">
											<StatusBadge
												status={formatCategory(comment.status_category_id)}
											/>
										</TableCell>
										<TableCell className="text-xs">
											{comment.sentiment_category_id ? (
												<StatusBadge
													status={formatCategory(
														comment.sentiment_category_id,
													)}
												/>
											) : (
												<span className="text-muted-foreground">&mdash;</span>
											)}
										</TableCell>
									</TableRow>
								);
							})}
							{pageData.length === 0 && (
								<TableRow>
									<TableCell
										colSpan={6}
										className="py-8 text-center text-muted-foreground text-sm"
									>
										No comments match the current filters.
									</TableCell>
								</TableRow>
							)}
						</TableBody>
					</Table>
				</div>

				{/* Pagination */}
				{totalPages > 1 && (
					<div className="flex items-center justify-between">
						<span className="text-muted-foreground text-xs">
							Page {page + 1} of {totalPages}
						</span>
						<div className="flex items-center gap-2">
							<Button
								variant="outline"
								size="sm"
								type="button"
								disabled={page === 0}
								onClick={() => setPage((p) => Math.max(0, p - 1))}
							>
								Previous
							</Button>
							<Button
								variant="outline"
								size="sm"
								type="button"
								disabled={page >= totalPages - 1}
								onClick={() =>
									setPage((p) => Math.min(totalPages - 1, p + 1))
								}
							>
								Next
							</Button>
						</div>
					</div>
				)}
			</div>
		</MainLayout>
	);
}
