import type * as React from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DetailField {
	label: string;
	value: React.ReactNode;
}

interface DetailSectionProps {
	title: string;
	fields: DetailField[];
	className?: string;
	columns?: 1 | 2 | 3;
}

export function DetailSection({
	title,
	fields,
	className,
	columns = 2,
}: DetailSectionProps) {
	const gridClass =
		columns === 1
			? "grid-cols-1"
			: columns === 3
				? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
				: "grid-cols-1 sm:grid-cols-2";

	return (
		<Card className={cn("gap-4 py-4", className)}>
			<CardHeader className="py-0">
				<CardTitle className="text-sm">{title}</CardTitle>
			</CardHeader>
			<CardContent className="py-0">
				<div className={cn("grid gap-x-6 gap-y-4", gridClass)}>
					{fields.map((field) => (
						<div key={field.label} className="space-y-1">
							<p className="text-muted-foreground text-xs font-medium">
								{field.label}
							</p>
							<div className="text-sm">{field.value ?? "\u2014"}</div>
						</div>
					))}
				</div>
			</CardContent>
		</Card>
	);
}
