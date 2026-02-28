"use client";

import type { ReactNode } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import {
	CartesianGrid,
	Legend,
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";

import MainLayout from "@/components/layout/main-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DetailSection } from "@/features/adboost/components/detail-section";
import { StatusBadge } from "@/features/adboost/components/status-badge";
import {
	getClientAdById,
	getBoostOrdersByAdId,
	getCommentsByAdId,
	getAdMetricsByAdId,
	getCompanyById,
	getProfileById,
} from "@/features/adboost/data/mock-data";

/** Convert snake_case status to Title Case for display */
function formatStatus(value: string): string {
	return value
		.split("_")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

/** Format a number with comma separators */
function formatNumber(n: number): string {
	return n.toLocaleString("en-US");
}

/** Format currency */
function formatCurrency(n: number): string {
	return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** Format percentage */
function formatPercent(n: number): string {
	return `${n.toFixed(2)}%`;
}

/** Truncate text with ellipsis */
function truncate(text: string, maxLen: number): string {
	return text.length > maxLen ? `${text.slice(0, maxLen)}...` : text;
}

// -- Page Header ---------------------------------------------------------------

function PageHeader({
	productType,
	status,
}: {
	productType: string;
	status: string;
}) {
	return (
		<div className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center justify-between border-border border-b px-4 py-2 lg:px-6">
			<div className="flex items-center gap-2">
				<SidebarTrigger />
				<Link href="/dashboard/client-ads">
					<Button
						variant="ghost"
						size="sm"
						className="h-7 gap-1 px-2 text-xs"
						type="button"
					>
						<ArrowLeft className="h-3.5 w-3.5" />
						Back
					</Button>
				</Link>
				<h1 className="font-medium text-[13px]">{productType}</h1>
				<StatusBadge status={status} />
			</div>
		</div>
	);
}

// -- Child Tab: Boost Orders ---------------------------------------------------

function BoostOrdersTab({ adId }: { adId: string }) {
	const router = useRouter();
	const orders = getBoostOrdersByAdId(adId);

	if (orders.length === 0) {
		return (
			<p className="py-8 text-center text-muted-foreground text-sm">
				No boost orders for this ad.
			</p>
		);
	}

	return (
		<div className="overflow-x-auto rounded-lg border">
			<table className="w-full text-sm">
				<thead>
					<tr className="border-b bg-muted/50">
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Order #
						</th>
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Engagement Type
						</th>
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Comments Requested
						</th>
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Status
						</th>
					</tr>
				</thead>
				<tbody>
					{orders.map((order) => (
						<tr
							key={order.id}
							className="cursor-pointer border-b transition-colors hover:bg-muted/50"
							onClick={() =>
								router.push(`/dashboard/boost-orders/${order.id}`)
							}
						>
							<td className="px-4 py-3 font-medium">{order.order_number}</td>
							<td className="px-4 py-3">
								<Badge variant="outline">
									{formatStatus(order.engagement_type_category_id)}
								</Badge>
							</td>
							<td className="px-4 py-3 tabular-nums">
								{order.comments_requested}
							</td>
							<td className="px-4 py-3">
								<StatusBadge
									status={formatStatus(order.status_category_id)}
								/>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

// -- Child Tab: Comments -------------------------------------------------------

function CommentsTab({ adId }: { adId: string }) {
	const router = useRouter();
	const adComments = getCommentsByAdId(adId);

	if (adComments.length === 0) {
		return (
			<p className="py-8 text-center text-muted-foreground text-sm">
				No comments for this ad.
			</p>
		);
	}

	return (
		<div className="overflow-x-auto rounded-lg border">
			<table className="w-full text-sm">
				<thead>
					<tr className="border-b bg-muted/50">
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Profile
						</th>
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Source
						</th>
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Comment
						</th>
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Status
						</th>
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Sentiment
						</th>
					</tr>
				</thead>
				<tbody>
					{adComments.map((comment) => {
						const profile = comment.profile_id
							? getProfileById(comment.profile_id)
							: null;
						return (
							<tr
								key={comment.id}
								className="cursor-pointer border-b transition-colors hover:bg-muted/50"
								onClick={() =>
									router.push(`/dashboard/comments/${comment.id}`)
								}
							>
								<td className="px-4 py-3 font-medium">
									{profile ? (
										<Link
											href={`/dashboard/profiles/${profile.id}`}
											className="hover:underline"
											onClick={(e) => e.stopPropagation()}
										>
											{profile.profile_name}
										</Link>
									) : (
										<span className="text-muted-foreground">
											{comment.commenter_name ?? "\u2014"}
										</span>
									)}
								</td>
								<td className="px-4 py-3">
									<Badge variant="outline">
										{formatStatus(comment.source_type_category_id)}
									</Badge>
								</td>
								<td className="px-4 py-3 text-muted-foreground">
									{truncate(comment.comment_text, 60)}
								</td>
								<td className="px-4 py-3">
									<StatusBadge
										status={formatStatus(comment.status_category_id)}
									/>
								</td>
								<td className="px-4 py-3">
									<StatusBadge
										status={formatStatus(comment.sentiment_category_id)}
									/>
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}

// -- Child Tab: Metrics --------------------------------------------------------

function MetricsTab({ adId }: { adId: string }) {
	const metrics = getAdMetricsByAdId(adId).sort(
		(a, b) => a.snapshot_date.localeCompare(b.snapshot_date),
	);

	if (metrics.length === 0) {
		return (
			<p className="py-8 text-center text-muted-foreground text-sm">
				No metrics recorded for this ad.
			</p>
		);
	}

	return (
		<div className="overflow-x-auto rounded-lg border">
			<table className="w-full text-sm">
				<thead>
					<tr className="border-b bg-muted/50">
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Date
						</th>
						<th className="px-4 py-3 text-right font-medium text-muted-foreground">
							CPM
						</th>
						<th className="px-4 py-3 text-right font-medium text-muted-foreground">
							Engagement Rate
						</th>
						<th className="px-4 py-3 text-right font-medium text-muted-foreground">
							Impressions
						</th>
						<th className="px-4 py-3 text-right font-medium text-muted-foreground">
							Spend
						</th>
					</tr>
				</thead>
				<tbody>
					{metrics.map((m) => (
						<tr key={m.id} className="border-b">
							<td className="px-4 py-3 font-medium">{m.snapshot_date}</td>
							<td className="px-4 py-3 text-right tabular-nums">
								{formatCurrency(m.cpm)}
							</td>
							<td className="px-4 py-3 text-right tabular-nums">
								{formatPercent(m.engagement_rate)}
							</td>
							<td className="px-4 py-3 text-right tabular-nums">
								{formatNumber(m.impressions)}
							</td>
							<td className="px-4 py-3 text-right tabular-nums">
								{formatCurrency(m.spend)}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

// -- Main Page Component -------------------------------------------------------

export default function ClientAdDetailPage() {
	const params = useParams();
	const id = params.id as string;

	const ad = getClientAdById(id);

	if (!ad) {
		return (
			<MainLayout
				headers={[
					<div
						key="header"
						className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center border-border border-b px-4 py-2 lg:px-6"
					>
						<div className="flex items-center gap-2">
							<SidebarTrigger />
							<Link href="/dashboard/client-ads">
								<Button
									variant="ghost"
									size="sm"
									className="h-7 gap-1 px-2 text-xs"
									type="button"
								>
									<ArrowLeft className="h-3.5 w-3.5" />
									Back
								</Button>
							</Link>
							<h1 className="font-medium text-[13px]">Client Ad Not Found</h1>
						</div>
					</div>,
				]}
			>
				<div className="p-6">
					<p className="text-muted-foreground">
						The client ad you are looking for does not exist.
					</p>
				</div>
			</MainLayout>
		);
	}

	const company = getCompanyById(ad.company_id);
	const boostOrdersList = getBoostOrdersByAdId(ad.id);
	const commentsList = getCommentsByAdId(ad.id);
	const metricsList = getAdMetricsByAdId(ad.id);

	return (
		<MainLayout
			headers={[
				<PageHeader
					key="header"
					productType={ad.product_type}
					status={formatStatus(ad.status_category_id)}
				/>,
			]}
		>
			<div className="space-y-6 p-6">
				{/* Detail Sections */}
				<div className="grid gap-6 lg:grid-cols-2">
					<DetailSection
						title="Ad Info"
						fields={[
							{
								label: "Company",
								value: company ? (
									<Link
										href={`/dashboard/companies/${company.id}`}
										className="text-blue-600 hover:underline dark:text-blue-400"
									>
										{company.full_name}
									</Link>
								) : (
									"\u2014"
								),
							},
							{
								label: "Ad URL",
								value: (
									<a
										href={ad.ad_url}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-1 text-blue-600 hover:underline dark:text-blue-400"
									>
										<span className="truncate max-w-[250px]">{ad.ad_url}</span>
										<ExternalLink className="h-3 w-3 shrink-0" />
									</a>
								),
							},
							{
								label: "Meta Ad ID",
								value: ad.ad_platform_id,
							},
							{
								label: "Product Type",
								value: ad.product_type,
							},
							{
								label: "Niche",
								value: (
									<Badge variant="outline">
										{formatStatus(ad.niche_category_id)}
									</Badge>
								),
							},
							{
								label: "Target Audience Description",
								value: ad.target_audience_description,
							},
						]}
					/>

					<div className="space-y-6">
						<DetailSection
							title="Status & Monitoring"
							fields={[
								{
									label: "Status",
									value: (
										<StatusBadge
											status={formatStatus(ad.status_category_id)}
										/>
									),
								},
								{
									label: "Monitoring Enabled",
									value: (
										<StatusBadge
											status={ad.monitoring_enabled ? "Yes" : "No"}
										/>
									),
								},
								{
									label: "Auto-Hide Negative",
									value: (
										<StatusBadge
											status={ad.auto_hide_negative ? "Yes" : "No"}
										/>
									),
								},
								{
									label: "Auto-Respond Positive",
									value: (
										<StatusBadge
											status={ad.auto_respond_positive ? "Yes" : "No"}
										/>
									),
								},
								{
									label: "Auto-Respond URL",
									value: ad.auto_respond_url ? (
										<a
											href={ad.auto_respond_url}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex items-center gap-1 text-blue-600 hover:underline dark:text-blue-400"
										>
											<span className="truncate max-w-[200px]">
												{ad.auto_respond_url}
											</span>
											<ExternalLink className="h-3 w-3 shrink-0" />
										</a>
									) : (
										"\u2014"
									),
								},
							]}
						/>

						{ad.internal_notes && (
							<DetailSection
								title="Notes"
								columns={1}
								fields={[
									{
										label: "Internal Notes",
										value: ad.internal_notes,
									},
								]}
							/>
						)}
					</div>
				</div>

				{/* Prototype Metrics */}
				{metricsList.length > 0 && (
					<div className="grid gap-4 lg:grid-cols-2">
						{/* CPM Over Time */}
						<Card>
							<CardHeader>
								<div className="flex items-center gap-2">
									<CardTitle className="text-sm">
										CPM Over Time
									</CardTitle>
									<Badge
										variant="outline"
										className="border-amber-300 bg-amber-50 text-[10px] text-amber-700 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-400"
									>
										PROTOTYPE
									</Badge>
								</div>
							</CardHeader>
							<CardContent>
								<div className="h-[220px] w-full">
									<ResponsiveContainer width="100%" height="100%">
										<LineChart
											data={[...metricsList]
												.sort((a, b) =>
													a.snapshot_date.localeCompare(
														b.snapshot_date,
													),
												)
												.map((m) => ({
													date: m.snapshot_date,
													cpm: m.cpm,
												}))}
										>
											<CartesianGrid strokeDasharray="3 3" />
											<XAxis
												dataKey="date"
												tick={{ fontSize: 11 }}
												tickFormatter={(v: string) =>
													v.slice(5)
												}
											/>
											<YAxis
												tick={{ fontSize: 11 }}
												tickFormatter={(v: number) =>
													`$${v}`
												}
											/>
											<Tooltip
												formatter={(value: number | undefined) => [
													formatCurrency(value ?? 0),
													"CPM",
												]}
												labelFormatter={(label: ReactNode) =>
													`Date: ${label}`
												}
											/>
											<Legend />
											<Line
												type="monotone"
												dataKey="cpm"
												name="CPM ($)"
												stroke="#3b82f6"
												strokeWidth={2}
												dot={false}
											/>
										</LineChart>
									</ResponsiveContainer>
								</div>
							</CardContent>
						</Card>

						{/* Engagement Rate Over Time */}
						<Card>
							<CardHeader>
								<div className="flex items-center gap-2">
									<CardTitle className="text-sm">
										Engagement Rate Over Time
									</CardTitle>
									<Badge
										variant="outline"
										className="border-amber-300 bg-amber-50 text-[10px] text-amber-700 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-400"
									>
										PROTOTYPE
									</Badge>
								</div>
							</CardHeader>
							<CardContent>
								<div className="h-[220px] w-full">
									<ResponsiveContainer width="100%" height="100%">
										<LineChart
											data={[...metricsList]
												.sort((a, b) =>
													a.snapshot_date.localeCompare(
														b.snapshot_date,
													),
												)
												.map((m) => ({
													date: m.snapshot_date,
													engagementRate:
														m.engagement_rate,
												}))}
										>
											<CartesianGrid strokeDasharray="3 3" />
											<XAxis
												dataKey="date"
												tick={{ fontSize: 11 }}
												tickFormatter={(v: string) =>
													v.slice(5)
												}
											/>
											<YAxis
												tick={{ fontSize: 11 }}
												tickFormatter={(v: number) =>
													`${v}%`
												}
											/>
											<Tooltip
												formatter={(value: number | undefined) => [
													formatPercent(value ?? 0),
													"Engagement Rate",
												]}
												labelFormatter={(label: ReactNode) =>
													`Date: ${label}`
												}
											/>
											<Legend />
											<Line
												type="monotone"
												dataKey="engagementRate"
												name="Engagement Rate (%)"
												stroke="#10b981"
												strokeWidth={2}
												dot={false}
											/>
										</LineChart>
									</ResponsiveContainer>
								</div>
							</CardContent>
						</Card>
					</div>
				)}

				{/* Child Tabs */}
				<Tabs defaultValue="boost-orders" className="space-y-4">
					<TabsList>
						<TabsTrigger value="boost-orders">
							Boost Orders ({boostOrdersList.length})
						</TabsTrigger>
						<TabsTrigger value="comments">
							Comments ({commentsList.length})
						</TabsTrigger>
						<TabsTrigger value="metrics">
							Metrics ({metricsList.length})
						</TabsTrigger>
					</TabsList>

					<TabsContent value="boost-orders">
						<BoostOrdersTab adId={ad.id} />
					</TabsContent>

					<TabsContent value="comments">
						<CommentsTab adId={ad.id} />
					</TabsContent>

					<TabsContent value="metrics">
						<MetricsTab adId={ad.id} />
					</TabsContent>
				</Tabs>
			</div>
		</MainLayout>
	);
}
