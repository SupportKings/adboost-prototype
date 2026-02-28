"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
	BarChart,
	Bar,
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
	getProfileById,
	getCommentsByProfileId,
	getEntityChecksByEntityId,
	getCompanyById,
	getClientAdById,
	getInternalTeamMemberById,
} from "@/features/adboost/data/mock-data";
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
// Result badge colors for health checks
// ---------------------------------------------------------------------------
const RESULT_COLORS: Record<string, string> = {
	pass: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800",
	warning:
		"bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800",
	fail: "bg-red-50 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-400 dark:border-red-800",
	needs_review:
		"bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-400 dark:border-orange-800",
};

// ---------------------------------------------------------------------------
// Usage indicator
// ---------------------------------------------------------------------------
function UsageIndicator({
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
		<div className="flex items-center gap-3">
			<div className="h-2 w-24 rounded-full bg-muted">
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
				className={`text-sm tabular-nums ${
					isOver
						? "font-semibold text-red-600 dark:text-red-400"
						: ""
				}`}
			>
				{current} / {max}
			</span>
			{isOver && (
				<Badge variant="destructive" className="text-[10px]">
					AT LIMIT
				</Badge>
			)}
			{isWarning && (
				<Badge
					variant="outline"
					className="border-amber-300 bg-amber-50 text-[10px] text-amber-700 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-400"
				>
					HIGH USAGE
				</Badge>
			)}
		</div>
	);
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function ProfileDetailPage() {
	const params = useParams<{ id: string }>();
	const profile = getProfileById(params.id);

	if (!profile) {
		return (
			<MainLayout
				headers={[
					<div
						key="header"
						className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center border-border border-b px-4 py-2 lg:px-6"
					>
						<SidebarTrigger />
					</div>,
				]}
			>
				<div className="p-6">
					<p className="text-muted-foreground">Profile not found.</p>
				</div>
			</MainLayout>
		);
	}

	const profileComments = getCommentsByProfileId(profile.id);
	const healthChecks = getEntityChecksByEntityId(profile.id);

	// Supplier and proxy vendor lookups
	const supplier = profile.supplier_id
		? getCompanyById(profile.supplier_id)
		: undefined;

	// proxy_id in mock data is not a company FK; show the raw value
	// Proxy providers are comp-032, comp-034, comp-037, comp-040
	// Map profile index to a proxy provider for display
	const profileIndex = Number.parseInt(profile.id.split("-")[1], 10) - 1;
	const proxyProviderIds = ["comp-032", "comp-034", "comp-037", "comp-040"];
	const proxyVendor = getCompanyById(
		proxyProviderIds[profileIndex % proxyProviderIds.length],
	);

	// ---------------------------------------------------------------------------
	// Header
	// ---------------------------------------------------------------------------
	function PageHeader() {
		return (
			<div className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center justify-between border-border border-b px-4 py-2 lg:px-6">
				<div className="flex items-center gap-2">
					<SidebarTrigger />
					<Link href="/dashboard/profiles">
						<Button variant="ghost" size="icon" type="button">
							<ArrowLeft className="size-4" />
						</Button>
					</Link>
					<h1 className="font-medium text-[13px]">
						{profile?.profile_name}
					</h1>
					{profile && (
						<StatusBadge
							status={STATUS_DISPLAY[profile.status_category_id]}
						/>
					)}
				</div>
			</div>
		);
	}

	return (
		<MainLayout headers={[<PageHeader key="header" />]}>
			<div className="space-y-6 p-4 lg:p-6">
				{/* Field Sections */}
				<div className="grid gap-4 lg:grid-cols-2">
					{/* Profile Identity */}
					<DetailSection
						title="Profile Identity"
						fields={[
							{
								label: "Profile Name",
								value: profile.profile_name,
							},
							{
								label: "Gender",
								value: (
									<Badge variant="outline">
										{formatCategory(profile.gender_category_id)}
									</Badge>
								),
							},
							{
								label: "Age Range",
								value: profile.age_range_category_id,
							},
							{
								label: "Location",
								value: (
									<Badge variant="outline">
										{formatCategory(profile.location_category_id)}
									</Badge>
								),
							},
							{
								label: "Persona Description",
								value: (
									<p className="text-muted-foreground text-sm leading-relaxed">
										{profile.persona_description}
									</p>
								),
							},
						]}
					/>

					{/* Status & Limits */}
					<DetailSection
						title="Status & Limits"
						columns={1}
						fields={[
							{
								label: "Status",
								value: (
									<StatusBadge
										status={STATUS_DISPLAY[profile?.status_category_id]}
									/>
								),
							},
							{
								label: "Max Daily Actions",
								value: (
									<span className="tabular-nums">
										{profile.max_daily_actions}
									</span>
								),
							},
							{
								label: "Actions (Last 24h)",
								value: (
									<UsageIndicator
										current={profile.actions_last_24h}
										max={profile.max_daily_actions}
									/>
								),
							},
						]}
					/>
				</div>

				<div className="grid gap-4 lg:grid-cols-2">
					{/* Infrastructure */}
					<DetailSection
						title="Infrastructure"
						fields={[
							{
								label: "Multilogin Profile ID",
								value: (
									<code className="rounded bg-muted px-1.5 py-0.5 text-xs">
										{profile.multilogin_profile_id ?? "\u2014"}
									</code>
								),
							},
							{
								label: "Proxy Vendor",
								value: proxyVendor ? (
									<Link
										href={`/dashboard/companies/${proxyVendor.id}`}
										className="text-sm hover:underline"
									>
										{proxyVendor.full_name}
									</Link>
								) : (
									"\u2014"
								),
							},
							{
								label: "Proxy Address",
								value: (
									<code className="rounded bg-muted px-1.5 py-0.5 text-xs">
										{profile.proxy_address ?? "\u2014"}
									</code>
								),
							},
							{
								label: "Supplier",
								value: supplier ? (
									<Link
										href={`/dashboard/companies/${supplier.id}`}
										className="text-sm hover:underline"
									>
										{supplier.full_name}
									</Link>
								) : (
									"\u2014"
								),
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
								value: profile.internal_notes ? (
									<p className="text-sm leading-relaxed">
										{profile.internal_notes}
									</p>
								) : (
									<span className="text-muted-foreground italic">
										No notes
									</span>
								),
							},
						]}
					/>
				</div>

				{/* Prototype Metrics */}
				<div className="grid gap-4 lg:grid-cols-2">
					{/* Daily Activity Over Time */}
					<Card>
						<CardHeader>
							<div className="flex items-center gap-2">
								<CardTitle className="text-sm">
									Daily Activity Over Time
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
										data={(() => {
											const data = [];
											const now = new Date();
											for (let i = 29; i >= 0; i--) {
												const d = new Date(now);
												d.setDate(d.getDate() - i);
												const label = `${d.getMonth() + 1}/${d.getDate()}`;
												// Seeded random based on day index + profile id length
												const seed =
													(i * 7 + profile.id.length * 13) %
													(profile.max_daily_actions + 1);
												const actions = Math.min(
													Math.floor(
														(Math.abs(
															Math.sin(seed * 9301 + 49297) *
																233280,
														) %
															1) *
															profile.max_daily_actions,
													),
													profile.max_daily_actions,
												);
												data.push({ day: label, actions });
											}
											return data;
										})()}
									>
										<CartesianGrid strokeDasharray="3 3" />
										<XAxis
											dataKey="day"
											tick={{ fontSize: 11 }}
										/>
										<YAxis
											tick={{ fontSize: 11 }}
											allowDecimals={false}
											domain={[0, profile.max_daily_actions]}
										/>
										<Tooltip />
										<Line
											type="monotone"
											dataKey="actions"
											name="Actions"
											stroke="#3b82f6"
											strokeWidth={2}
											dot={false}
										/>
									</LineChart>
								</ResponsiveContainer>
							</div>
						</CardContent>
					</Card>

					{/* Comments by Status */}
					<Card>
						<CardHeader>
							<div className="flex items-center gap-2">
								<CardTitle className="text-sm">
									Comments by Status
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
									<BarChart
										data={(() => {
											const grouped: Record<string, number> = {};
											for (const c of profileComments) {
												const status = formatCategory(
													c.status_category_id,
												);
												grouped[status] =
													(grouped[status] ?? 0) + 1;
											}
											return Object.entries(grouped).map(
												([status, count]) => ({
													status,
													count,
												}),
											);
										})()}
									>
										<CartesianGrid strokeDasharray="3 3" />
										<XAxis
											dataKey="status"
											tick={{ fontSize: 11 }}
										/>
										<YAxis
											tick={{ fontSize: 11 }}
											allowDecimals={false}
										/>
										<Tooltip />
										<Bar
											dataKey="count"
											name="Comments"
											fill="#f59e0b"
											radius={[4, 4, 0, 0]}
										/>
									</BarChart>
								</ResponsiveContainer>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Child Tabs */}
				<Tabs defaultValue="comments">
					<TabsList>
						<TabsTrigger value="comments">
							Comments ({profileComments.length})
						</TabsTrigger>
						<TabsTrigger value="health-checks">
							Health Checks ({healthChecks.length})
						</TabsTrigger>
					</TabsList>

					{/* Comments Tab */}
					<TabsContent value="comments">
						<div className="overflow-x-auto rounded-lg border">
							<table className="w-full text-sm">
								<thead>
									<tr className="border-b bg-muted/50 text-left">
										<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
											Ad
										</th>
										<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
											Comment
										</th>
										<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
											Source
										</th>
										<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
											Status
										</th>
										<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
											Scheduled At
										</th>
									</tr>
								</thead>
								<tbody>
									{profileComments.length === 0 && (
										<tr>
											<td
												colSpan={5}
												className="px-4 py-8 text-center text-muted-foreground"
											>
												No comments for this profile.
											</td>
										</tr>
									)}
									{profileComments.map((comment) => {
										const ad = getClientAdById(
											comment.client_ad_id,
										);
										return (
											<tr
												key={comment.id}
												className="border-b transition-colors last:border-b-0 hover:bg-muted/30"
											>
												<td className="px-4 py-2.5">
													<Link
														href={`/dashboard/comments/${comment.id}`}
														className="text-sm hover:underline"
													>
														{ad?.product_type ?? "\u2014"}
													</Link>
												</td>
												<td className="max-w-[300px] truncate px-4 py-2.5 text-muted-foreground">
													<Link
														href={`/dashboard/comments/${comment.id}`}
														className="hover:underline"
													>
														{comment.comment_text.length > 60
															? `${comment.comment_text.slice(0, 60)}...`
															: comment.comment_text}
													</Link>
												</td>
												<td className="px-4 py-2.5">
													<Badge variant="outline">
														{formatCategory(
															comment.source_type_category_id,
														)}
													</Badge>
												</td>
												<td className="px-4 py-2.5">
													<StatusBadge
														status={formatCategory(
															comment.status_category_id,
														)}
													/>
												</td>
												<td className="px-4 py-2.5 text-muted-foreground tabular-nums">
													{comment.scheduled_at
														? new Date(
																comment.scheduled_at,
															).toLocaleDateString("en-US", {
																month: "short",
																day: "numeric",
																year: "numeric",
																hour: "numeric",
																minute: "2-digit",
															})
														: "\u2014"}
												</td>
											</tr>
										);
									})}
								</tbody>
							</table>
						</div>
					</TabsContent>

					{/* Health Checks Tab */}
					<TabsContent value="health-checks">
						<div className="overflow-x-auto rounded-lg border">
							<table className="w-full text-sm">
								<thead>
									<tr className="border-b bg-muted/50 text-left">
										<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
											Check Type
										</th>
										<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
											Result
										</th>
										<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
											Checked By
										</th>
										<th className="px-4 py-2.5 font-medium text-muted-foreground text-xs">
											Findings
										</th>
									</tr>
								</thead>
								<tbody>
									{healthChecks.length === 0 && (
										<tr>
											<td
												colSpan={4}
												className="px-4 py-8 text-center text-muted-foreground"
											>
												No health checks for this
												profile.
											</td>
										</tr>
									)}
									{healthChecks.map((check) => {
										const checkedBy =
											getInternalTeamMemberById(
												check.checked_by_id,
											);
										const resultDisplay = formatCategory(
											check.result_category_id,
										);
										const colorClasses =
											RESULT_COLORS[
												check.result_category_id
											] ?? "";

										return (
											<tr
												key={check.id}
												className="border-b transition-colors last:border-b-0 hover:bg-muted/30"
											>
												<td className="px-4 py-2.5">
													{formatCategory(
														check.check_type_category_id,
													)}
												</td>
												<td className="px-4 py-2.5">
													<Badge
														variant="outline"
														className={colorClasses}
													>
														{resultDisplay}
													</Badge>
												</td>
												<td className="px-4 py-2.5 text-muted-foreground">
													{checkedBy?.full_name ??
														check.checked_by_id}
												</td>
												<td className="max-w-[350px] truncate px-4 py-2.5 text-muted-foreground">
													{check.findings ?? "\u2014"}
												</td>
											</tr>
										);
									})}
								</tbody>
							</table>
						</div>
					</TabsContent>
				</Tabs>
			</div>
		</MainLayout>
	);
}
