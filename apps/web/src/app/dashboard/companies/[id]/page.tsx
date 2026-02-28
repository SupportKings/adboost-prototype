"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Plus } from "lucide-react";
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

import { Badge } from "@/components/ui/badge";
import MainLayout from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DetailSection } from "@/features/adboost/components/detail-section";
import { StatusBadge } from "@/features/adboost/components/status-badge";
import {
	getAccountAssignmentsByCompanyId,
	getBoostOrdersByCompanyId,
	getClientAdById,
	getClientAdsByCompanyId,
	getCompanyById,
	getCompanyPurchasesByCompanyId,
	getContactsByCompanyId,
	getInternalTeamMemberById,
	getOfferById,
	getPaymentsByCompanyId,
	getRequestsByCompanyId,
} from "@/features/adboost/data/mock-data";

// ── Helpers ───────────────────────────────────────────────────

/** Convert snake_case status to Title Case for display */
function formatStatus(value: string): string {
	return value
		.split("_")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

function formatDate(dateStr: string | null): string {
	if (!dateStr) return "\u2014";
	return new Date(dateStr).toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
	});
}

function formatCurrency(amount: number, currency = "USD"): string {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency,
		minimumFractionDigits: 2,
	}).format(amount);
}

function truncateUrl(url: string, maxLength = 40): string {
	if (url.length <= maxLength) return url;
	return `${url.slice(0, maxLength)}...`;
}

function maskToken(token: string | null): string {
	if (!token) return "\u2014";
	if (token.length <= 8) return "****";
	return `${token.slice(0, 6)}...${"*".repeat(8)}`;
}

// ── Page Header ───────────────────────────────────────────────

function PageHeader({ name, status }: { name: string; status: string }) {
	return (
		<div className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center justify-between border-border border-b px-4 py-2 lg:px-6">
			<div className="flex items-center gap-2">
				<SidebarTrigger />
				<Link href="/dashboard/companies">
					<Button variant="ghost" size="icon" className="h-7 w-7">
						<ArrowLeft className="h-4 w-4" />
					</Button>
				</Link>
				<h1 className="font-medium text-[13px]">{name}</h1>
				<StatusBadge status={formatStatus(status)} />
			</div>
		</div>
	);
}

// ── Reusable sub-table ────────────────────────────────────────

interface TableColumn<T> {
	header: string;
	accessor: (row: T) => React.ReactNode;
	className?: string;
}

function DataTable<T extends { id: string }>({
	data,
	columns,
	onRowClick,
	emptyMessage = "No records found.",
}: {
	data: T[];
	columns: TableColumn<T>[];
	onRowClick?: (row: T) => string;
	emptyMessage?: string;
}) {
	return (
		<div className="overflow-x-auto rounded-lg border">
			<table className="w-full text-sm">
				<thead>
					<tr className="border-b bg-muted/50">
						{columns.map((col) => (
							<th
								key={col.header}
								className="px-4 py-3 text-left font-medium text-muted-foreground"
							>
								{col.header}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{data.length === 0 ? (
						<tr>
							<td
								colSpan={columns.length}
								className="px-4 py-8 text-center text-muted-foreground"
							>
								{emptyMessage}
							</td>
						</tr>
					) : (
						data.map((row) => {
							const href = onRowClick ? onRowClick(row) : undefined;
							return (
								<tr
									key={row.id}
									className={
										href
											? "cursor-pointer border-b transition-colors hover:bg-muted/50"
											: "border-b"
									}
								>
									{columns.map((col) => (
										<td
											key={col.header}
											className={col.className ?? "px-4 py-3"}
										>
											{href && col === columns[0] ? (
												<Link href={href} className="hover:underline">
													{col.accessor(row)}
												</Link>
											) : (
												col.accessor(row)
											)}
										</td>
									))}
								</tr>
							);
						})
					)}
				</tbody>
			</table>
		</div>
	);
}

// ── Main Page Component ───────────────────────────────────────

export default function CompanyDetailPage() {
	const params = useParams<{ id: string }>();
	const company = getCompanyById(params.id);

	if (!company) {
		return (
			<MainLayout
				headers={[
					<div
						key="header"
						className="sticky top-0 z-10 flex h-[45px] shrink-0 items-center border-border border-b px-4 py-2 lg:px-6"
					>
						<div className="flex items-center gap-2">
							<SidebarTrigger />
							<Link href="/dashboard/companies">
								<Button variant="ghost" size="icon" className="h-7 w-7">
									<ArrowLeft className="h-4 w-4" />
								</Button>
							</Link>
							<h1 className="font-medium text-[13px]">Company Not Found</h1>
						</div>
					</div>,
				]}
			>
				<div className="p-6">
					<p className="text-muted-foreground">
						No company found with ID &quot;{params.id}&quot;.{" "}
						<Link
							href="/dashboard/companies"
							className="text-primary underline"
						>
							Return to Companies
						</Link>
					</p>
				</div>
			</MainLayout>
		);
	}

	// ── Fetch related data ──────────────────────────────────────
	const contactsList = getContactsByCompanyId(company.id);
	const adsList = getClientAdsByCompanyId(company.id);
	const ordersList = getBoostOrdersByCompanyId(company.id);
	const purchasesList = getCompanyPurchasesByCompanyId(company.id);
	const paymentsList = getPaymentsByCompanyId(company.id);
	const requestsList = getRequestsByCompanyId(company.id);
	const assignmentsList = getAccountAssignmentsByCompanyId(company.id);

	return (
		<MainLayout
			headers={[
				<PageHeader
					key="header"
					name={company.full_name}
					status={company.status_category_id}
				/>,
			]}
		>
			<div className="space-y-6 p-6">
				{/* ── Field Sections ──────────────────────────────────── */}
				<div className="grid gap-4 lg:grid-cols-2">
					<DetailSection
						title="Company Info"
						fields={[
							{ label: "Full Name", value: company.full_name },
							{ label: "Email", value: company.email },
							{ label: "Phone", value: company.phone ?? "\u2014" },
							{
								label: "Website",
								value: company.website ? (
									<a
										href={company.website}
										target="_blank"
										rel="noopener noreferrer"
										className="text-primary hover:underline"
									>
										{company.website}
									</a>
								) : (
									"\u2014"
								),
							},
						]}
					/>

					<DetailSection
						title="Classification"
						fields={[
							{
								label: "Is Client",
								value: (
									<StatusBadge status={company.is_client ? "Yes" : "No"} />
								),
							},
							{
								label: "Is Vendor",
								value: (
									<StatusBadge status={company.is_vendor ? "Yes" : "No"} />
								),
							},
							{
								label: "Status",
								value: (
									<StatusBadge
										status={formatStatus(company.status_category_id)}
									/>
								),
							},
							{
								label: "Source",
								value: (
									<StatusBadge
										status={formatStatus(company.source_category_id)}
										showDot={false}
									/>
								),
							},
							{
								label: "Vendor Type",
								value: company.vendor_type_category_id
									? formatStatus(company.vendor_type_category_id)
									: "\u2014",
							},
						]}
						columns={3}
					/>

					<DetailSection
						title="Meta Integration"
						fields={[
							{
								label: "Meta Connected",
								value: (
									<StatusBadge
										status={
											company.meta_account_connected ? "Yes" : "No"
										}
									/>
								),
							},
							{
								label: "Meta Access Token",
								value: maskToken(company.meta_access_token),
							},
							{
								label: "Whop Customer ID",
								value: company.whop_customer_id ?? "\u2014",
							},
						]}
					/>

					<DetailSection
						title="Notes"
						columns={1}
						fields={[
							{
								label: "Internal Notes",
								value: company.internal_notes ?? "No notes.",
							},
						]}
					/>
				</div>

				{/* ── Prototype Metrics ─────────────────────────────── */}
				<div className="grid gap-4 lg:grid-cols-2">
					{/* Monthly Revenue from Client */}
					<Card>
						<CardHeader>
							<div className="flex items-center gap-2">
								<CardTitle className="text-sm">
									Monthly Revenue from Client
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
										const grouped: Record<string, number> = {};
										for (const p of paymentsList) {
											const month = new Date(
												p.created_at,
											).toLocaleDateString("en-US", {
												year: "2-digit",
												month: "short",
											});
											grouped[month] =
												(grouped[month] ?? 0) + p.amount;
										}
										return Object.entries(grouped).map(
											([month, total]) => ({ month, total }),
										);
									})()}
								>
									<CartesianGrid strokeDasharray="3 3" />
									<XAxis dataKey="month" fontSize={12} />
									<YAxis fontSize={12} />
									<Tooltip
										formatter={(value: number | undefined) =>
											`$${(value ?? 0).toLocaleString()}`
										}
									/>
									<Line
										type="monotone"
										dataKey="total"
										stroke="#6366f1"
										strokeWidth={2}
										dot={{ r: 4 }}
									/>
								</LineChart>
							</ResponsiveContainer>
						</CardContent>
					</Card>

					{/* Boost Orders by Status */}
					<Card>
						<CardHeader>
							<div className="flex items-center gap-2">
								<CardTitle className="text-sm">
									Boost Orders by Status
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
										const grouped: Record<string, number> = {};
										for (const o of ordersList) {
											const status = formatStatus(
												o.status_category_id,
											);
											grouped[status] =
												(grouped[status] ?? 0) + 1;
										}
										return Object.entries(grouped).map(
											([status, count]) => ({ status, count }),
										);
									})()}
								>
									<CartesianGrid strokeDasharray="3 3" />
									<XAxis dataKey="status" fontSize={12} />
									<YAxis
										fontSize={12}
										allowDecimals={false}
									/>
									<Tooltip />
									<Bar
										dataKey="count"
										fill="#f59e0b"
										radius={[4, 4, 0, 0]}
									/>
								</BarChart>
							</ResponsiveContainer>
						</CardContent>
					</Card>
				</div>

				{/* ── Child Tabs ──────────────────────────────────────── */}
				<Tabs defaultValue="contacts">
					<TabsList className="flex-wrap">
						<TabsTrigger value="contacts">
							Contacts ({contactsList.length})
						</TabsTrigger>
						<TabsTrigger value="ads">
							Ads ({adsList.length})
						</TabsTrigger>
						<TabsTrigger value="orders">
							Boost Orders ({ordersList.length})
						</TabsTrigger>
						<TabsTrigger value="subscriptions">
							Subscriptions ({purchasesList.length})
						</TabsTrigger>
						<TabsTrigger value="payments">
							Payments ({paymentsList.length})
						</TabsTrigger>
						<TabsTrigger value="requests">
							Requests ({requestsList.length})
						</TabsTrigger>
						<TabsTrigger value="assignments">
							Assignments ({assignmentsList.length})
						</TabsTrigger>
					</TabsList>

					{/* ── Contacts Tab ─────────────────────────────────── */}
					<TabsContent value="contacts">
						<div className="mb-3 flex items-center justify-between">
							<h3 className="font-medium text-sm">Contacts</h3>
							<Button size="sm" variant="outline" disabled className="h-7 gap-1.5 text-xs">
								<Plus className="h-3.5 w-3.5" />
								Add
							</Button>
						</div>
						<DataTable
							data={contactsList}
							emptyMessage="No contacts for this company."
							columns={[
								{ header: "Name", accessor: (r) => r.full_name },
								{
									header: "Email",
									accessor: (r) => r.email,
									className: "px-4 py-3 text-muted-foreground",
								},
								{
									header: "Phone",
									accessor: (r) => r.phone ?? "\u2014",
								},
								{
									header: "Role",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(r.role_category_id)}
											showDot={false}
										/>
									),
								},
								{
									header: "Primary",
									accessor: (r) => (
										<StatusBadge status={r.is_primary ? "Yes" : "No"} />
									),
								},
							]}
						/>
					</TabsContent>

					{/* ── Ads Tab ──────────────────────────────────────── */}
					<TabsContent value="ads">
						<div className="mb-3 flex items-center justify-between">
							<h3 className="font-medium text-sm">Ads</h3>
							<Button size="sm" variant="outline" disabled className="h-7 gap-1.5 text-xs">
								<Plus className="h-3.5 w-3.5" />
								Add
							</Button>
						</div>
						<DataTable
							data={adsList}
							emptyMessage="No ads for this company."
							onRowClick={(r) => `/dashboard/client-ads/${r.id}`}
							columns={[
								{
									header: "Ad URL",
									accessor: (r) => (
										<a
											href={r.ad_url}
											target="_blank"
											rel="noopener noreferrer"
											className="text-primary hover:underline"
											onClick={(e) => e.stopPropagation()}
										>
											{truncateUrl(r.ad_url)}
										</a>
									),
								},
								{ header: "Product", accessor: (r) => r.product_type },
								{
									header: "Niche",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(r.niche_category_id)}
											showDot={false}
										/>
									),
								},
								{
									header: "Status",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(r.status_category_id)}
										/>
									),
								},
								{
									header: "Monitoring",
									accessor: (r) => (
										<StatusBadge
											status={r.monitoring_enabled ? "Yes" : "No"}
										/>
									),
								},
							]}
						/>
					</TabsContent>

					{/* ── Boost Orders Tab ─────────────────────────────── */}
					<TabsContent value="orders">
						<div className="mb-3 flex items-center justify-between">
							<h3 className="font-medium text-sm">Boost Orders</h3>
							<Button size="sm" variant="outline" disabled className="h-7 gap-1.5 text-xs">
								<Plus className="h-3.5 w-3.5" />
								Add
							</Button>
						</div>
						<DataTable
							data={ordersList}
							emptyMessage="No boost orders for this company."
							onRowClick={(r) => `/dashboard/boost-orders/${r.id}`}
							columns={[
								{
									header: "Order #",
									accessor: (r) => r.order_number,
								},
								{
									header: "Ad",
									accessor: (r) => {
										const ad = getClientAdById(r.client_ad_id);
										return ad ? ad.product_type : "\u2014";
									},
								},
								{
									header: "Engagement Type",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(
												r.engagement_type_category_id,
											)}
											showDot={false}
										/>
									),
								},
								{
									header: "Comments Requested",
									accessor: (r) => r.comments_requested,
									className: "px-4 py-3 tabular-nums",
								},
								{
									header: "Status",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(r.status_category_id)}
										/>
									),
								},
							]}
						/>
					</TabsContent>

					{/* ── Subscriptions Tab ────────────────────────────── */}
					<TabsContent value="subscriptions">
						<div className="mb-3 flex items-center justify-between">
							<h3 className="font-medium text-sm">Subscriptions</h3>
							<Button size="sm" variant="outline" disabled className="h-7 gap-1.5 text-xs">
								<Plus className="h-3.5 w-3.5" />
								Add
							</Button>
						</div>
						<DataTable
							data={purchasesList}
							emptyMessage="No subscriptions for this company."
							columns={[
								{
									header: "Offer",
									accessor: (r) => {
										const offer = getOfferById(r.offer_id);
										return offer ? offer.name : "\u2014";
									},
								},
								{
									header: "Credits",
									accessor: (r) => r.capacity_total,
									className: "px-4 py-3 tabular-nums",
								},
								{
									header: "Status",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(r.status_category_id)}
										/>
									),
								},
								{
									header: "Start Date",
									accessor: (r) => formatDate(r.start_date),
								},
								{
									header: "End Date",
									accessor: (r) => formatDate(r.end_date),
								},
							]}
						/>
					</TabsContent>

					{/* ── Payments Tab ─────────────────────────────────── */}
					<TabsContent value="payments">
						<div className="mb-3 flex items-center justify-between">
							<h3 className="font-medium text-sm">Payments</h3>
							<Button size="sm" variant="outline" disabled className="h-7 gap-1.5 text-xs">
								<Plus className="h-3.5 w-3.5" />
								Add
							</Button>
						</div>
						<DataTable
							data={paymentsList}
							emptyMessage="No payments for this company."
							columns={[
								{
									header: "Direction",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(r.direction_category_id)}
											showDot={false}
										/>
									),
								},
								{
									header: "Amount",
									accessor: (r) =>
										formatCurrency(r.amount, r.currency),
									className: "px-4 py-3 tabular-nums",
								},
								{
									header: "Method",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(
												r.payment_method_category_id,
											)}
											showDot={false}
										/>
									),
								},
								{
									header: "Status",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(r.status_category_id)}
										/>
									),
								},
								{
									header: "Reference",
									accessor: (r) => r.reference ?? "\u2014",
									className: "px-4 py-3 text-muted-foreground",
								},
							]}
						/>
					</TabsContent>

					{/* ── Requests Tab ─────────────────────────────────── */}
					<TabsContent value="requests">
						<div className="mb-3 flex items-center justify-between">
							<h3 className="font-medium text-sm">Requests</h3>
							<Button size="sm" variant="outline" disabled className="h-7 gap-1.5 text-xs">
								<Plus className="h-3.5 w-3.5" />
								Add
							</Button>
						</div>
						<DataTable
							data={requestsList}
							emptyMessage="No requests for this company."
							onRowClick={(r) => `/dashboard/requests/${r.id}`}
							columns={[
								{
									header: "Request #",
									accessor: (r) => r.request_number,
								},
								{
									header: "Title",
									accessor: (r) => r.title,
								},
								{
									header: "Priority",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(r.priority_category_id)}
											showDot={false}
										/>
									),
								},
								{
									header: "Status",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(r.status_category_id)}
										/>
									),
								},
							]}
						/>
					</TabsContent>

					{/* ── Assignments Tab ──────────────────────────────── */}
					<TabsContent value="assignments">
						<div className="mb-3 flex items-center justify-between">
							<h3 className="font-medium text-sm">Assignments</h3>
							<Button size="sm" variant="outline" disabled className="h-7 gap-1.5 text-xs">
								<Plus className="h-3.5 w-3.5" />
								Add
							</Button>
						</div>
						<DataTable
							data={assignmentsList}
							emptyMessage="No team assignments for this company."
							columns={[
								{
									header: "Team Member",
									accessor: (r) => {
										const member = getInternalTeamMemberById(
											r.internal_team_id,
										);
										return member ? member.full_name : "\u2014";
									},
								},
								{
									header: "Entity Type",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(r.entity_type)}
											showDot={false}
										/>
									),
								},
								{
									header: "Assignment Type",
									accessor: (r) => (
										<StatusBadge
											status={formatStatus(
												r.assignment_type_category_id,
											)}
											showDot={false}
										/>
									),
								},
							]}
						/>
					</TabsContent>
				</Tabs>
			</div>
		</MainLayout>
	);
}
