"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
	BarChart,
	Bar,
	CartesianGrid,
	Cell,
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import MainLayout from "@/components/layout/main-layout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { StatusBadge } from "@/features/adboost/components/status-badge";
import { DetailSection } from "@/features/adboost/components/detail-section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import {
	getBoostOrderById,
	getCommentsByBoostOrderId,
	getCompanyById,
	getClientAdById,
	getOfferById,
	companyPurchases,
	getProfileById,
} from "@/features/adboost/data/mock-data";
import type {
	BoostOrderStatusCategory,
	Comment,
} from "@/features/adboost/types";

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

// Map comment statuses for display
function commentStatusDisplay(status: string): string {
	const map: Record<string, string> = {
		pending: "Pending",
		posted: "Posted",
		failed: "Failed",
		hidden: "Posted",
		deleted: "Failed",
		flagged: "Pending",
	};
	return map[status] ?? formatCategory(status);
}

// ---------------------------------------------------------------------------
// Date formatter
// ---------------------------------------------------------------------------
function formatDate(dateStr: string | null): string {
	if (!dateStr) return "\u2014";
	const d = new Date(dateStr);
	return d.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
		hour: "numeric",
		minute: "2-digit",
	});
}

// ---------------------------------------------------------------------------
// Truncate text
// ---------------------------------------------------------------------------
function truncate(text: string, maxLen: number): string {
	if (text.length <= maxLen) return text;
	return `${text.slice(0, maxLen)}...`;
}

// ---------------------------------------------------------------------------
// Page Header
// ---------------------------------------------------------------------------
function PageHeader({
	orderNumber,
	statusLabel,
}: {
	orderNumber: string;
	statusLabel: string;
}) {
	return (
		<div className="sticky top-0 z-10 flex h-[45px] flex-shrink-0 items-center justify-between border-border border-b px-4 py-2 lg:px-6">
			<div className="flex items-center gap-2">
				<SidebarTrigger />
				<Link href="/dashboard/boost-orders">
					<Button variant="ghost" size="icon" type="button">
						<ArrowLeftIcon className="h-4 w-4" />
					</Button>
				</Link>
				<h1 className="font-medium text-[13px]">{orderNumber}</h1>
				<StatusBadge status={statusLabel} />
			</div>
		</div>
	);
}

// ---------------------------------------------------------------------------
// Comments Table
// ---------------------------------------------------------------------------
function CommentsTable({ comments }: { comments: Comment[] }) {
	if (comments.length === 0) {
		return (
			<p className="py-8 text-center text-muted-foreground text-sm">
				No comments found for this order.
			</p>
		);
	}

	return (
		<div className="overflow-x-auto rounded-lg border">
			<table className="w-full text-sm">
				<thead>
					<tr className="border-b bg-muted/50">
						<th className="px-4 py-2.5 text-left font-medium text-muted-foreground text-xs">
							Profile
						</th>
						<th className="px-4 py-2.5 text-left font-medium text-muted-foreground text-xs">
							Comment
						</th>
						<th className="px-4 py-2.5 text-left font-medium text-muted-foreground text-xs">
							Source
						</th>
						<th className="px-4 py-2.5 text-left font-medium text-muted-foreground text-xs">
							Status
						</th>
						<th className="px-4 py-2.5 text-left font-medium text-muted-foreground text-xs">
							Scheduled At
						</th>
					</tr>
				</thead>
				<tbody>
					{comments.map((comment) => {
						const profile = comment.profile_id
							? getProfileById(comment.profile_id)
							: null;
						const profileName =
							profile?.profile_name ??
							comment.commenter_name ??
							"\u2014";

						return (
							<tr
								key={comment.id}
								className="border-b transition-colors hover:bg-muted/30"
							>
								<td className="px-4 py-2.5">
									<Link
										href={`/dashboard/comments/${comment.id}`}
										className="font-medium text-primary hover:underline"
									>
										{profileName}
									</Link>
								</td>
								<td
									className="max-w-[320px] px-4 py-2.5 text-muted-foreground"
									title={comment.comment_text}
								>
									{truncate(comment.comment_text, 80)}
								</td>
								<td className="px-4 py-2.5 text-muted-foreground">
									{formatCategory(
										comment.source_type_category_id,
									)}
								</td>
								<td className="px-4 py-2.5">
									<StatusBadge
										status={commentStatusDisplay(
											comment.status_category_id,
										)}
									/>
								</td>
								<td className="px-4 py-2.5 text-muted-foreground text-xs">
									{formatDate(comment.scheduled_at)}
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------
export default function BoostOrderDetailPage() {
	const params = useParams<{ id: string }>();
	const order = getBoostOrderById(params.id);

	const orderComments = useMemo(() => {
		if (!order) return [];
		return getCommentsByBoostOrderId(order.id);
	}, [order]);

	if (!order) {
		return (
			<MainLayout
				headers={[
					<PageHeader
						key="header"
						orderNumber="Not Found"
						statusLabel="Failed"
					/>,
				]}
			>
				<div className="p-6">
					<p className="text-muted-foreground">
						Boost order not found. Please check the URL and try again.
					</p>
				</div>
			</MainLayout>
		);
	}

	const company = getCompanyById(order.company_id);
	const ad = getClientAdById(order.client_ad_id);
	const purchase = companyPurchases.find(
		(p) => p.id === order.company_purchase_id,
	);
	const offer = purchase ? getOfferById(purchase.offer_id) : undefined;

	const statusLabel = STATUS_DISPLAY[order.status_category_id];

	return (
		<MainLayout
			headers={[
				<PageHeader
					key="header"
					orderNumber={order.order_number}
					statusLabel={statusLabel}
				/>,
			]}
		>
			<div className="space-y-6 p-4 lg:p-6">
				{/* Order Info */}
				<DetailSection
					title="Order Info"
					fields={[
						{
							label: "Order Number",
							value: order.order_number,
						},
						{
							label: "Company",
							value: company ? (
								<Link
									href={`/dashboard/companies/${company.id}`}
									className="text-primary hover:underline"
								>
									{company.full_name}
								</Link>
							) : (
								"\u2014"
							),
						},
						{
							label: "Ad",
							value: ad ? (
								<div className="space-y-0.5">
									<Link
										href={`/dashboard/client-ads/${ad.id}`}
										className="text-primary hover:underline"
									>
										{ad.product_type}
									</Link>
									<p className="max-w-[300px] truncate text-muted-foreground text-xs">
										{ad.ad_url}
									</p>
								</div>
							) : (
								"\u2014"
							),
						},
						{
							label: "Credit Pool",
							value:
								offer && purchase ? (
									<span>
										{offer.name}{" "}
										<span className="text-muted-foreground text-xs">
											({purchase.capacity_total}{" "}
											{formatCategory(
												purchase.capacity_unit_category_id,
											)}
											)
										</span>
									</span>
								) : (
									"\u2014"
								),
						},
					]}
				/>

				{/* Fulfillment */}
				<DetailSection
					title="Fulfillment"
					columns={3}
					fields={[
						{
							label: "Engagement Type",
							value: formatCategory(
								order.engagement_type_category_id,
							),
						},
						{
							label: "Comments Requested",
							value: (
								<span className="tabular-nums">
									{order.comments_requested}
								</span>
							),
						},
						{
							label: "Status",
							value: <StatusBadge status={statusLabel} />,
						},
					]}
				/>

				{/* Notes */}
				<DetailSection
					title="Notes"
					columns={1}
					fields={[
						{
							label: "Internal Notes",
							value: order.internal_notes || "\u2014",
						},
					]}
				/>

				{/* ── Prototype Metrics ─────────────────────────────── */}
				<div className="grid gap-4 lg:grid-cols-2">
					{/* Comment Delivery Progress */}
					<Card>
						<CardHeader>
							<div className="flex items-center gap-2">
								<CardTitle className="text-sm">
									Comment Delivery Progress
								</CardTitle>
								<Badge className="bg-amber-100 text-amber-800 border-amber-300 text-[10px]">
									PROTOTYPE
								</Badge>
							</div>
						</CardHeader>
						<CardContent>
							<ResponsiveContainer width="100%" height={220}>
								<BarChart
									data={(() => {
										const STATUS_COLORS: Record<string, string> = {
											pending: "#f59e0b",
											posted: "#10b981",
											failed: "#ef4444",
											hidden: "#6b7280",
											deleted: "#6b7280",
											flagged: "#f97316",
										};
										const grouped: Record<string, number> = {};
										for (const c of orderComments) {
											const s = c.status_category_id;
											grouped[s] = (grouped[s] ?? 0) + 1;
										}
										return Object.entries(grouped).map(
											([status, count]) => ({
												status: formatCategory(status),
												count,
												fill: STATUS_COLORS[status] ?? "#8b5cf6",
											}),
										);
									})()}
								>
									<CartesianGrid strokeDasharray="3 3" />
									<XAxis dataKey="status" fontSize={12} />
									<YAxis fontSize={12} allowDecimals={false} />
									<Tooltip />
									<Bar dataKey="count" radius={[4, 4, 0, 0]}>
										{(() => {
											const STATUS_COLORS: Record<string, string> = {
												pending: "#f59e0b",
												posted: "#10b981",
												failed: "#ef4444",
												hidden: "#6b7280",
												deleted: "#6b7280",
												flagged: "#f97316",
											};
											const grouped: Record<string, number> = {};
											for (const c of orderComments) {
												const s = c.status_category_id;
												grouped[s] = (grouped[s] ?? 0) + 1;
											}
											return Object.entries(grouped).map(
												([status]) => (
													<Cell
														key={status}
														fill={STATUS_COLORS[status] ?? "#8b5cf6"}
													/>
												),
											);
										})()}
									</Bar>
								</BarChart>
							</ResponsiveContainer>
						</CardContent>
					</Card>

					{/* Comments Posted Over Time */}
					<Card>
						<CardHeader>
							<div className="flex items-center gap-2">
								<CardTitle className="text-sm">
									Comments Posted Over Time
								</CardTitle>
								<Badge className="bg-amber-100 text-amber-800 border-amber-300 text-[10px]">
									PROTOTYPE
								</Badge>
							</div>
						</CardHeader>
						<CardContent>
							<ResponsiveContainer width="100%" height={220}>
								<LineChart
									data={(() => {
										const posted = orderComments.filter(
											(c) => c.status_category_id === "posted",
										);
										const dateCounts: Record<string, number> = {};
										for (const c of posted) {
											const date = c.created_at.split("T")[0];
											if (date) {
												dateCounts[date] =
													(dateCounts[date] ?? 0) + 1;
											}
										}
										const sorted = Object.keys(dateCounts).sort();
										let cumulative = 0;
										return sorted.map((date) => {
											cumulative += dateCounts[date] ?? 0;
											return {
												date: new Date(date).toLocaleDateString(
													"en-US",
													{ month: "short", day: "numeric" },
												),
												cumulative,
											};
										});
									})()}
								>
									<CartesianGrid strokeDasharray="3 3" />
									<XAxis dataKey="date" fontSize={12} />
									<YAxis fontSize={12} allowDecimals={false} />
									<Tooltip />
									<Line
										type="monotone"
										dataKey="cumulative"
										stroke="#6366f1"
										strokeWidth={2}
										dot={{ r: 4 }}
									/>
								</LineChart>
							</ResponsiveContainer>
						</CardContent>
					</Card>
				</div>

				{/* Tabs */}
				<Tabs defaultValue="comments">
					<TabsList>
						<TabsTrigger value="comments">
							Comments ({orderComments.length})
						</TabsTrigger>
					</TabsList>
					<TabsContent value="comments" className="mt-4">
						<CommentsTable comments={orderComments} />
					</TabsContent>
				</Tabs>
			</div>
		</MainLayout>
	);
}
