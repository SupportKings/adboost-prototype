"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
	BarChart,
	Bar,
	CartesianGrid,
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
import { DetailSection } from "@/features/adboost/components/detail-section";
import { StatusBadge } from "@/features/adboost/components/status-badge";
import {
	getRequestById,
	getCompanyById,
	getClientAdById,
	getBoostOrderById,
	getProfileById,
	getCommentById,
	contacts,
	internalTeamMembers,
	requests,
} from "@/features/adboost/data/mock-data";

// ── Helpers ──────────────────────────────────────────────────

/** Convert snake_case to Title Case for display */
function formatStatus(value: string): string {
	return value
		.split("_")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

/** Truncate text to a max length, appending ellipsis if needed */
function truncate(text: string, maxLength: number): string {
	if (text.length <= maxLength) return text;
	return `${text.slice(0, maxLength)}...`;
}

/** Format ISO date string to a readable format */
function formatDate(dateStr: string): string {
	const date = new Date(dateStr);
	return date.toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});
}

/** Resolve a raised_by_id to a display name */
function resolveRaisedBy(
	raisedByType: string,
	raisedById: string,
): string {
	if (raisedByType === "contact") {
		const contact = contacts.find((c) => c.id === raisedById);
		return contact?.full_name ?? raisedById;
	}
	if (raisedByType === "internal_team") {
		const member = internalTeamMembers.find((m) => m.id === raisedById);
		return member?.full_name ?? raisedById;
	}
	return raisedById;
}

/** Build a link for a related entity, or return the id as text */
function buildRelatedEntityLink(
	entityType: string | null,
	entityId: string | null,
): React.ReactNode {
	if (!entityType || !entityId) {
		return <span className="text-muted-foreground">None</span>;
	}

	const routeMap: Record<string, string> = {
		client_ad: "/dashboard/client-ads",
		boost_order: "/dashboard/boost-orders",
		profile: "/dashboard/profiles",
		comment: "/dashboard/comments",
		company_purchase: "/dashboard/companies",
	};

	// Resolve display name where possible
	let displayLabel = entityId;
	if (entityType === "client_ad") {
		const ad = getClientAdById(entityId);
		displayLabel = ad ? `Ad: ${ad.product_type}` : entityId;
	} else if (entityType === "boost_order") {
		const order = getBoostOrderById(entityId);
		displayLabel = order ? `Order: ${order.order_number}` : entityId;
	} else if (entityType === "profile") {
		const profile = getProfileById(entityId);
		displayLabel = profile ? `Profile: ${profile.profile_name}` : entityId;
	} else if (entityType === "comment") {
		const comment = getCommentById(entityId);
		displayLabel = comment
			? `Comment: ${truncate(comment.comment_text, 40)}`
			: entityId;
	}

	const basePath = routeMap[entityType];
	if (basePath) {
		return (
			<Link
				href={`${basePath}/${entityId}`}
				className="font-medium text-primary hover:underline"
			>
				{displayLabel}
			</Link>
		);
	}

	return displayLabel;
}

// ── Page Header ──────────────────────────────────────────────

function PageHeader({
	requestNumber,
	title,
	status,
}: {
	requestNumber: string;
	title: string;
	status: string;
}) {
	return (
		<div className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center justify-between border-border border-b px-4 py-2 lg:px-6">
			<div className="flex items-center gap-2">
				<SidebarTrigger />
				<Link href="/dashboard/requests">
					<Button
						variant="ghost"
						size="icon"
						className="h-7 w-7"
						type="button"
					>
						<ArrowLeft className="h-4 w-4" />
					</Button>
				</Link>
				<h1 className="font-medium text-[13px]">
					{requestNumber} &mdash; {truncate(title, 40)}
				</h1>
				<StatusBadge status={formatStatus(status)} />
			</div>
		</div>
	);
}

// ── Main Page Component ──────────────────────────────────────

export default function RequestDetailPage() {
	const params = useParams<{ id: string }>();
	const request = getRequestById(params.id);

	if (!request) {
		return (
			<MainLayout
				headers={[
					<div
						key="header"
						className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center border-border border-b px-4 py-2 lg:px-6"
					>
						<SidebarTrigger />
						<Link href="/dashboard/requests" className="ml-2">
							<Button
								variant="ghost"
								size="icon"
								className="h-7 w-7"
								type="button"
							>
								<ArrowLeft className="h-4 w-4" />
							</Button>
						</Link>
						<h1 className="ml-2 font-medium text-[13px]">Request Not Found</h1>
					</div>,
				]}
			>
				<div className="p-6">
					<p className="text-muted-foreground">
						No request found with ID &quot;{params.id}&quot;.
					</p>
				</div>
			</MainLayout>
		);
	}

	const company = getCompanyById(request.company_id);

	return (
		<MainLayout
			headers={[
				<PageHeader
					key="header"
					requestNumber={request.request_number}
					title={request.title}
					status={request.status_category_id}
				/>,
			]}
		>
			<div className="space-y-6 p-6">
				{/* Section 1: Request Info */}
				<DetailSection
					title="Request Info"
					fields={[
						{
							label: "Request Number",
							value: request.request_number,
						},
						{
							label: "Company",
							value: company ? (
								<Link
									href={`/dashboard/companies/${company.id}`}
									className="font-medium text-primary hover:underline"
								>
									{company.full_name}
								</Link>
							) : (
								request.company_id
							),
						},
						{
							label: "Request Type",
							value: formatStatus(request.request_type_category_id),
						},
						{
							label: "Source",
							value: formatStatus(request.source_category_id),
						},
					]}
				/>

				{/* Section 2: Raised By */}
				<DetailSection
					title="Raised By"
					fields={[
						{
							label: "Raised By Type",
							value:
								request.raised_by_type === "contact"
									? "Contact"
									: "Internal Team",
						},
						{
							label: "Raised By",
							value: resolveRaisedBy(
								request.raised_by_type,
								request.raised_by_id,
							),
						},
						{
							label: "Priority",
							value: (
								<StatusBadge
									status={
										request.priority_category_id === "medium"
											? "Normal"
											: formatStatus(request.priority_category_id)
									}
								/>
							),
						},
					]}
				/>

				{/* Section 3: Details */}
				<DetailSection
					title="Details"
					columns={1}
					fields={[
						{
							label: "Title",
							value: request.title,
						},
						{
							label: "Description",
							value: (
								<p className="whitespace-pre-wrap text-sm">
									{request.description}
								</p>
							),
						},
						{
							label: "Status",
							value: (
								<StatusBadge
									status={formatStatus(request.status_category_id)}
								/>
							),
						},
					]}
				/>

				{/* Section 4: Related Entity */}
				<DetailSection
					title="Related Entity"
					fields={[
						{
							label: "Entity Type",
							value: request.related_entity_type
								? formatStatus(request.related_entity_type)
								: "\u2014",
						},
						{
							label: "Entity",
							value: buildRelatedEntityLink(
								request.related_entity_type,
								request.related_entity_id,
							),
						},
					]}
				/>

				{/* Section 5: Resolution */}
				<DetailSection
					title="Resolution"
					columns={1}
					fields={[
						{
							label: "Resolution",
							value: request.resolution ? (
								<p className="whitespace-pre-wrap text-sm">
									{request.resolution}
								</p>
							) : (
								<span className="text-muted-foreground italic">
									Not yet resolved
								</span>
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
							value: request.internal_notes ? (
								<p className="whitespace-pre-wrap text-sm">
									{request.internal_notes}
								</p>
							) : (
								<span className="text-muted-foreground">{"\u2014"}</span>
							),
						},
					]}
				/>

				{/* Prototype Metrics */}
				<Card>
					<CardHeader>
						<div className="flex items-center gap-2">
							<CardTitle className="text-sm">
								Time to Resolution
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
						<div className="h-[260px] w-full">
							<ResponsiveContainer width="100%" height="100%">
								<BarChart
									data={(() => {
										const grouped: Record<
											string,
											{ totalDays: number; count: number }
										> = {};
										for (const r of requests) {
											if (
												r.status_category_id !== "resolved" &&
												r.status_category_id !== "closed"
											) {
												continue;
											}
											const type = formatStatus(
												r.request_type_category_id,
											);
											if (!grouped[type]) {
												grouped[type] = {
													totalDays: 0,
													count: 0,
												};
											}
											// Use a deterministic offset based on request index
											const idx = requests.indexOf(r);
											const dayOffset =
												((idx * 7 + 3) % 14) + 1;
											grouped[type].totalDays += dayOffset;
											grouped[type].count += 1;
										}
										return Object.entries(grouped).map(
											([type, { totalDays, count }]) => ({
												type,
												avgDays: Math.round(
													(totalDays / count) * 10,
												) / 10,
											}),
										);
									})()}
								>
									<CartesianGrid strokeDasharray="3 3" />
									<XAxis
										dataKey="type"
										tick={{ fontSize: 11 }}
										interval={0}
										angle={-20}
										textAnchor="end"
										height={60}
									/>
									<YAxis
										tick={{ fontSize: 11 }}
										allowDecimals={false}
										label={{
											value: "Avg Days",
											angle: -90,
											position: "insideLeft",
											style: { fontSize: 11 },
										}}
									/>
									<Tooltip
										formatter={(value: number | undefined) => [
											`${value ?? 0} days`,
											"Avg Resolution Time",
										]}
									/>
									<Bar
										dataKey="avgDays"
										name="Avg Days"
										fill="#3b82f6"
										radius={[4, 4, 0, 0]}
									/>
								</BarChart>
							</ResponsiveContainer>
						</div>
					</CardContent>
				</Card>

				{/* Metadata footer */}
				<p className="text-muted-foreground text-xs">
					Created: {formatDate(request.created_at)}
				</p>
			</div>
		</MainLayout>
	);
}
