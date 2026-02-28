"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Line, LineChart, ResponsiveContainer } from "recharts";

interface KpiStatusItem {
	label: string;
	value: number;
	color: string;
}

interface KpiTrendPoint {
	date: string;
	value: number;
}

interface KpiCardBaseProps {
	title: string;
	className?: string;
}

interface KpiCardSingleProps extends KpiCardBaseProps {
	mode: "single";
	value: string | number;
	subtitle?: string;
}

interface KpiCardStatusProps extends KpiCardBaseProps {
	mode: "status";
	items: KpiStatusItem[];
	total?: number;
}

interface KpiCardTrendProps extends KpiCardBaseProps {
	mode: "trend";
	value: string | number;
	data: KpiTrendPoint[];
	color?: string;
	subtitle?: string;
}

type KpiCardProps = KpiCardSingleProps | KpiCardStatusProps | KpiCardTrendProps;

function PrototypeBadge() {
	return (
		<Badge
			variant="outline"
			className="border-amber-300 bg-amber-50 text-[10px] text-amber-700 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-400"
		>
			PROTOTYPE
		</Badge>
	);
}

function SingleContent({
	value,
	subtitle,
}: { value: string | number; subtitle?: string }) {
	return (
		<div>
			<p className="font-bold text-2xl tabular-nums">{value}</p>
			{subtitle && (
				<p className="mt-1 text-muted-foreground text-xs">{subtitle}</p>
			)}
		</div>
	);
}

function StatusContent({
	items,
	total,
}: { items: KpiStatusItem[]; total?: number }) {
	const computedTotal = total ?? items.reduce((sum, item) => sum + item.value, 0);

	return (
		<div className="space-y-2">
			{computedTotal > 0 && (
				<p className="font-bold text-2xl tabular-nums">{computedTotal}</p>
			)}
			<div className="flex flex-wrap gap-x-4 gap-y-1">
				{items.map((item) => (
					<div key={item.label} className="flex items-center gap-1.5">
						<span
							className="inline-block h-2 w-2 rounded-full"
							style={{ backgroundColor: item.color }}
						/>
						<span className="text-muted-foreground text-xs">
							{item.label}
						</span>
						<span className="font-medium text-xs tabular-nums">
							{item.value}
						</span>
					</div>
				))}
			</div>
		</div>
	);
}

function TrendContent({
	value,
	data,
	color = "hsl(var(--primary))",
	subtitle,
}: {
	value: string | number;
	data: KpiTrendPoint[];
	color?: string;
	subtitle?: string;
}) {
	return (
		<div className="space-y-2">
			<div>
				<p className="font-bold text-2xl tabular-nums">{value}</p>
				{subtitle && (
					<p className="mt-1 text-muted-foreground text-xs">{subtitle}</p>
				)}
			</div>
			{data.length > 1 && (
				<div className="h-[60px] w-full">
					<ResponsiveContainer width="100%" height="100%">
						<LineChart data={data}>
							<Line
								type="monotone"
								dataKey="value"
								stroke={color}
								strokeWidth={2}
								dot={false}
							/>
						</LineChart>
					</ResponsiveContainer>
				</div>
			)}
		</div>
	);
}

export function KpiCard(props: KpiCardProps) {
	const { title, className, mode } = props;

	return (
		<Card className={cn("gap-3 py-4", className)}>
			<CardHeader className="flex-row items-center justify-between py-0">
				<CardTitle className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
					{title}
				</CardTitle>
				<PrototypeBadge />
			</CardHeader>
			<CardContent className="py-0">
				{mode === "single" && (
					<SingleContent value={props.value} subtitle={props.subtitle} />
				)}
				{mode === "status" && (
					<StatusContent items={props.items} total={props.total} />
				)}
				{mode === "trend" && (
					<TrendContent
						value={props.value}
						data={props.data}
						color={props.color}
						subtitle={props.subtitle}
					/>
				)}
			</CardContent>
		</Card>
	);
}
