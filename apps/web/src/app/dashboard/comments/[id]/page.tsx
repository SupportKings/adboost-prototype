"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
	CartesianGrid,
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
import { DetailSection } from "@/features/adboost/components/detail-section";
import { StatusBadge } from "@/features/adboost/components/status-badge";
import {
	getBoostOrderById,
	getClientAdById,
	getCommentById,
	getCommentsByBoostOrderId,
	getProfileById,
} from "@/features/adboost/data/mock-data";
import { ArrowLeft } from "lucide-react";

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

/** Format an ISO datetime string for display. */
function formatDatetime(iso: string): string {
	const date = new Date(iso);
	return date.toLocaleString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		hour12: true,
	});
}

// ---------------------------------------------------------------------------
// Page Header (rendered inside MainLayout headers array)
// ---------------------------------------------------------------------------

interface PageHeaderProps {
	commentText: string;
	statusLabel: string;
}

function PageHeader({ commentText, statusLabel }: PageHeaderProps) {
	return (
		<div className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center justify-between border-border border-b px-4 py-2 lg:px-6">
			<div className="flex items-center gap-2">
				<SidebarTrigger />
				<Link
					href="/dashboard/comments"
					className="flex items-center gap-1 text-muted-foreground text-xs hover:text-foreground"
				>
					<ArrowLeft className="h-3.5 w-3.5" />
					<span>Comments</span>
				</Link>
				<span className="text-muted-foreground text-xs">/</span>
				<h1 className="font-medium text-[13px]">
					{truncate(commentText, 40)}
				</h1>
				<StatusBadge status={statusLabel} />
			</div>
		</div>
	);
}

// ---------------------------------------------------------------------------
// Not Found State
// ---------------------------------------------------------------------------

function NotFound() {
	return (
		<MainLayout
			headers={[
				<div
					key="header"
					className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center border-border border-b px-4 py-2 lg:px-6"
				>
					<div className="flex items-center gap-2">
						<SidebarTrigger />
						<Link
							href="/dashboard/comments"
							className="flex items-center gap-1 text-muted-foreground text-xs hover:text-foreground"
						>
							<ArrowLeft className="h-3.5 w-3.5" />
							<span>Comments</span>
						</Link>
					</div>
				</div>,
			]}
		>
			<div className="p-6">
				<p className="text-muted-foreground">Comment not found.</p>
			</div>
		</MainLayout>
	);
}

// ---------------------------------------------------------------------------
// Main Page Component
// ---------------------------------------------------------------------------

export default function CommentDetailPage() {
	const params = useParams<{ id: string }>();
	const comment = getCommentById(params.id);

	const threadComments = useMemo(() => {
		if (!comment?.boost_order_id) return [];
		return getCommentsByBoostOrderId(comment.boost_order_id);
	}, [comment]);

	if (!comment) {
		return <NotFound />;
	}

	const ad = getClientAdById(comment.client_ad_id);
	const boostOrder = comment.boost_order_id
		? getBoostOrderById(comment.boost_order_id)
		: null;
	const profile = comment.profile_id
		? getProfileById(comment.profile_id)
		: null;
	const parentComment = comment.parent_comment_id
		? getCommentById(comment.parent_comment_id)
		: null;
	const responseComment = comment.response_comment_id
		? getCommentById(comment.response_comment_id)
		: null;

	const statusLabel = formatCategory(comment.status_category_id);

	return (
		<MainLayout
			headers={[
				<PageHeader
					key="header"
					commentText={comment.comment_text}
					statusLabel={statusLabel}
				/>,
			]}
		>
			<div className="space-y-6 p-6">
				{/* Section 1: Comment Context */}
				<DetailSection
					title="Comment Context"
					fields={[
						{
							label: "Ad",
							value: ad ? (
								<div className="space-y-0.5">
									<Link
										href={`/dashboard/client-ads/${ad.id}`}
										className="text-blue-600 hover:underline dark:text-blue-400"
									>
										{ad.product_type}
									</Link>
									<p className="max-w-[300px] truncate text-muted-foreground text-xs">
										{ad.ad_url}
									</p>
								</div>
							) : (
								comment.client_ad_id
							),
						},
						{
							label: "Boost Order",
							value: boostOrder ? (
								<Link
									href={`/dashboard/boost-orders/${boostOrder.id}`}
									className="text-blue-600 hover:underline dark:text-blue-400"
								>
									{boostOrder.order_number}
								</Link>
							) : (
								<span className="text-muted-foreground">&mdash;</span>
							),
						},
						{
							label: "Profile",
							value: profile ? (
								<Link
									href={`/dashboard/profiles/${profile.id}`}
									className="text-blue-600 hover:underline dark:text-blue-400"
								>
									{profile.profile_name}
								</Link>
							) : (
								<span className="text-muted-foreground">&mdash;</span>
							),
						},
						{
							label: "Source Type",
							value: formatCategory(comment.source_type_category_id),
						},
					]}
				/>

				{/* Section 2: Content */}
				<DetailSection
					title="Content"
					columns={1}
					fields={[
						{
							label: "Comment Text",
							value: (
								<p className="whitespace-pre-wrap">{comment.comment_text}</p>
							),
						},
						{
							label: "Meta Comment ID",
							value: comment.meta_comment_id ? (
								<span className="font-mono text-xs">
									{comment.meta_comment_id}
								</span>
							) : (
								<span className="text-muted-foreground">&mdash;</span>
							),
						},
						{
							label: "Commenter Name",
							value: comment.commenter_name ?? (
								<span className="text-muted-foreground">&mdash;</span>
							),
						},
					]}
				/>

				{/* Section 3: Status & Classification */}
				<DetailSection
					title="Status & Classification"
					fields={[
						{
							label: "Status",
							value: (
								<StatusBadge
									status={formatCategory(comment.status_category_id)}
								/>
							),
						},
						{
							label: "Sentiment",
							value: comment.sentiment_category_id ? (
								<StatusBadge
									status={formatCategory(comment.sentiment_category_id)}
								/>
							) : (
								<span className="text-muted-foreground">&mdash;</span>
							),
						},
						{
							label: "Action",
							value: formatCategory(comment.action_category_id),
						},
						{
							label: "Fulfillment Method",
							value: comment.fulfillment_method_category_id ? (
								formatCategory(comment.fulfillment_method_category_id)
							) : (
								<span className="text-muted-foreground">&mdash;</span>
							),
						},
					]}
				/>

				{/* Section 4: Relationships */}
				<DetailSection
					title="Relationships"
					fields={[
						{
							label: "Response Comment",
							value: responseComment ? (
								<Link
									href={`/dashboard/comments/${responseComment.id}`}
									className="text-blue-600 hover:underline dark:text-blue-400"
								>
									{truncate(responseComment.comment_text, 50)}
								</Link>
							) : (
								<span className="text-muted-foreground">&mdash;</span>
							),
						},
						{
							label: "Parent Comment",
							value: parentComment ? (
								<Link
									href={`/dashboard/comments/${parentComment.id}`}
									className="text-blue-600 hover:underline dark:text-blue-400"
								>
									{truncate(parentComment.comment_text, 50)}
								</Link>
							) : (
								<span className="text-muted-foreground">&mdash;</span>
							),
						},
					]}
				/>

				{/* Section 5: Scheduling */}
				<DetailSection
					title="Scheduling"
					fields={[
						{
							label: "Scheduled At",
							value: comment.scheduled_at ? (
								formatDatetime(comment.scheduled_at)
							) : (
								<span className="text-muted-foreground">&mdash;</span>
							),
						},
						{
							label: "Detected At",
							value: comment.detected_at ? (
								formatDatetime(comment.detected_at)
							) : (
								<span className="text-muted-foreground">&mdash;</span>
							),
						},
					]}
				/>

				{/* Section 6: Notes */}
				<DetailSection
					title="Notes"
					columns={1}
					fields={[
						{
							label: "Internal Notes",
							value: comment.internal_notes ? (
								<p className="whitespace-pre-wrap">{comment.internal_notes}</p>
							) : (
								<span className="text-muted-foreground">&mdash;</span>
							),
						},
					]}
				/>

				{/* ── Prototype Metrics ─────────────────────────────── */}
				<Card>
					<CardHeader>
						<div className="flex items-center gap-2">
							<CardTitle className="text-sm">
								Thread Activity
							</CardTitle>
							<Badge className="bg-amber-100 text-amber-800 border-amber-300 text-[10px]">
								PROTOTYPE
							</Badge>
						</div>
					</CardHeader>
					<CardContent>
						{threadComments.length > 0 ? (
							<ResponsiveContainer width="100%" height={220}>
								<LineChart
									data={(() => {
										const dateCounts: Record<string, number> = {};
										for (const c of threadComments) {
											const date = c.created_at.split("T")[0];
											if (date) {
												dateCounts[date] =
													(dateCounts[date] ?? 0) + 1;
											}
										}
										const sorted = Object.keys(dateCounts).sort();
										return sorted.map((date) => ({
											date: new Date(date).toLocaleDateString(
												"en-US",
												{ month: "short", day: "numeric" },
											),
											count: dateCounts[date] ?? 0,
										}));
									})()}
								>
									<CartesianGrid strokeDasharray="3 3" />
									<XAxis dataKey="date" fontSize={12} />
									<YAxis fontSize={12} allowDecimals={false} />
									<Tooltip />
									<Line
										type="monotone"
										dataKey="count"
										stroke="#6366f1"
										strokeWidth={2}
										dot={{ r: 4 }}
									/>
								</LineChart>
							</ResponsiveContainer>
						) : (
							<p className="py-8 text-center text-muted-foreground text-sm">
								No thread data available
							</p>
						)}
					</CardContent>
				</Card>
			</div>
		</MainLayout>
	);
}
