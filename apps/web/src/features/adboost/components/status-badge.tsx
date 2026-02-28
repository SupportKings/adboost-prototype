import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * All known status strings across AdBoost entities.
 */
type CompanyStatus = "New" | "Meta Connected" | "Active" | "Paused" | "Churned";

type BoostOrderStatus =
	| "New"
	| "Queued"
	| "In Progress"
	| "Partially Complete"
	| "Complete"
	| "Blocked"
	| "Failed";

type CommentStatus =
	| "Queued"
	| "Scheduled"
	| "Posting"
	| "Posted"
	| "Failed"
	| "Blocked";

type ProfileStatus =
	| "New"
	| "Warming Up"
	| "Active"
	| "Checkpoint"
	| "Cooldown"
	| "Banned";

type Sentiment = "Positive" | "Neutral" | "Negative" | "Ambiguous";

type Priority = "Low" | "Normal" | "Urgent";

type RequestStatus =
	| "New"
	| "In Progress"
	| "Waiting on Client"
	| "Resolved"
	| "Won't Fix";

type PaymentStatus = "Completed" | "Pending" | "Failed" | "Refunded";

type EntityCheck = "Healthy" | "Needs Attention" | "At Risk" | "Failed";

type BooleanLabel = "Yes" | "No";

type Direction = "Inbound" | "Outbound";

type AdBoostStatus =
	| CompanyStatus
	| BoostOrderStatus
	| CommentStatus
	| ProfileStatus
	| Sentiment
	| Priority
	| RequestStatus
	| PaymentStatus
	| EntityCheck
	| BooleanLabel
	| Direction;

/**
 * Color mapping: [backgroundClass, textClass, dotColor]
 */
const STATUS_COLORS: Record<string, [string, string, string]> = {
	// Greens - success / active / positive states
	Active: ["bg-emerald-50 dark:bg-emerald-950", "text-emerald-700 dark:text-emerald-400", "bg-emerald-500"],
	Complete: ["bg-emerald-50 dark:bg-emerald-950", "text-emerald-700 dark:text-emerald-400", "bg-emerald-500"],
	Posted: ["bg-emerald-50 dark:bg-emerald-950", "text-emerald-700 dark:text-emerald-400", "bg-emerald-500"],
	Completed: ["bg-emerald-50 dark:bg-emerald-950", "text-emerald-700 dark:text-emerald-400", "bg-emerald-500"],
	Resolved: ["bg-emerald-50 dark:bg-emerald-950", "text-emerald-700 dark:text-emerald-400", "bg-emerald-500"],
	Healthy: ["bg-emerald-50 dark:bg-emerald-950", "text-emerald-700 dark:text-emerald-400", "bg-emerald-500"],
	Positive: ["bg-emerald-50 dark:bg-emerald-950", "text-emerald-700 dark:text-emerald-400", "bg-emerald-500"],
	Yes: ["bg-emerald-50 dark:bg-emerald-950", "text-emerald-700 dark:text-emerald-400", "bg-emerald-500"],

	// Blues - in progress / processing states
	"In Progress": ["bg-blue-50 dark:bg-blue-950", "text-blue-700 dark:text-blue-400", "bg-blue-500"],
	Posting: ["bg-blue-50 dark:bg-blue-950", "text-blue-700 dark:text-blue-400", "bg-blue-500"],
	"Meta Connected": ["bg-blue-50 dark:bg-blue-950", "text-blue-700 dark:text-blue-400", "bg-blue-500"],
	"Warming Up": ["bg-blue-50 dark:bg-blue-950", "text-blue-700 dark:text-blue-400", "bg-blue-500"],
	Inbound: ["bg-blue-50 dark:bg-blue-950", "text-blue-700 dark:text-blue-400", "bg-blue-500"],

	// Purples - queued / scheduled / waiting states
	Queued: ["bg-violet-50 dark:bg-violet-950", "text-violet-700 dark:text-violet-400", "bg-violet-500"],
	Scheduled: ["bg-violet-50 dark:bg-violet-950", "text-violet-700 dark:text-violet-400", "bg-violet-500"],
	"Waiting on Client": ["bg-violet-50 dark:bg-violet-950", "text-violet-700 dark:text-violet-400", "bg-violet-500"],

	// Yellows / Amber - new / attention / partial states
	New: ["bg-amber-50 dark:bg-amber-950", "text-amber-700 dark:text-amber-400", "bg-amber-500"],
	"Partially Complete": ["bg-amber-50 dark:bg-amber-950", "text-amber-700 dark:text-amber-400", "bg-amber-500"],
	"Needs Attention": ["bg-amber-50 dark:bg-amber-950", "text-amber-700 dark:text-amber-400", "bg-amber-500"],
	Pending: ["bg-amber-50 dark:bg-amber-950", "text-amber-700 dark:text-amber-400", "bg-amber-500"],
	Normal: ["bg-amber-50 dark:bg-amber-950", "text-amber-700 dark:text-amber-400", "bg-amber-500"],
	Neutral: ["bg-amber-50 dark:bg-amber-950", "text-amber-700 dark:text-amber-400", "bg-amber-500"],
	Ambiguous: ["bg-amber-50 dark:bg-amber-950", "text-amber-700 dark:text-amber-400", "bg-amber-500"],
	Checkpoint: ["bg-amber-50 dark:bg-amber-950", "text-amber-700 dark:text-amber-400", "bg-amber-500"],

	// Oranges - cooldown / paused / caution states
	Paused: ["bg-orange-50 dark:bg-orange-950", "text-orange-700 dark:text-orange-400", "bg-orange-500"],
	Cooldown: ["bg-orange-50 dark:bg-orange-950", "text-orange-700 dark:text-orange-400", "bg-orange-500"],
	"At Risk": ["bg-orange-50 dark:bg-orange-950", "text-orange-700 dark:text-orange-400", "bg-orange-500"],

	// Reds - failure / destructive / negative states
	Failed: ["bg-red-50 dark:bg-red-950", "text-red-700 dark:text-red-400", "bg-red-500"],
	Blocked: ["bg-red-50 dark:bg-red-950", "text-red-700 dark:text-red-400", "bg-red-500"],
	Banned: ["bg-red-50 dark:bg-red-950", "text-red-700 dark:text-red-400", "bg-red-500"],
	Churned: ["bg-red-50 dark:bg-red-950", "text-red-700 dark:text-red-400", "bg-red-500"],
	Negative: ["bg-red-50 dark:bg-red-950", "text-red-700 dark:text-red-400", "bg-red-500"],
	Urgent: ["bg-red-50 dark:bg-red-950", "text-red-700 dark:text-red-400", "bg-red-500"],
	No: ["bg-red-50 dark:bg-red-950", "text-red-700 dark:text-red-400", "bg-red-500"],

	// Grays - won't fix / refunded / low / outbound
	"Won't Fix": ["bg-gray-50 dark:bg-gray-900", "text-gray-700 dark:text-gray-400", "bg-gray-500"],
	Refunded: ["bg-gray-50 dark:bg-gray-900", "text-gray-700 dark:text-gray-400", "bg-gray-500"],
	Low: ["bg-gray-50 dark:bg-gray-900", "text-gray-700 dark:text-gray-400", "bg-gray-500"],
	Outbound: ["bg-gray-50 dark:bg-gray-900", "text-gray-700 dark:text-gray-400", "bg-gray-500"],
};

const DEFAULT_COLORS: [string, string, string] = [
	"bg-gray-50 dark:bg-gray-900",
	"text-gray-700 dark:text-gray-400",
	"bg-gray-500",
];

interface StatusBadgeProps {
	status: AdBoostStatus | (string & {});
	className?: string;
	showDot?: boolean;
}

export function StatusBadge({
	status,
	className,
	showDot = true,
}: StatusBadgeProps) {
	const [bgClass, textClass, dotClass] = STATUS_COLORS[status] ?? DEFAULT_COLORS;

	return (
		<Badge
			variant="outline"
			className={cn(
				"gap-1.5 border-transparent font-medium",
				bgClass,
				textClass,
				className,
			)}
		>
			{showDot && (
				<span className={cn("inline-block h-1.5 w-1.5 rounded-full", dotClass)} />
			)}
			{status}
		</Badge>
	);
}

export type { AdBoostStatus };
