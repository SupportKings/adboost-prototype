// ============================================================
// AdBoost Prototype – Domain Types
// ============================================================
// Every interface mirrors its database table 1-to-1.
// Category fields use string-literal union types so the
// compiler can narrow values without an extra enum import.
// ============================================================

// ------------------------------------------------------------
// Category union types (string literals)
// ------------------------------------------------------------

/** Company.status_category_id */
export type CompanyStatusCategory =
	| "active"
	| "inactive"
	| "suspended"
	| "onboarding"
	| "churned";

/** Company.source_category_id */
export type CompanySourceCategory =
	| "referral"
	| "organic"
	| "paid_ad"
	| "partner"
	| "outbound"
	| "whop";

/** Company.vendor_type_category_id */
export type VendorTypeCategory =
	| "profile_supplier"
	| "proxy_provider"
	| "llm_provider"
	| null;

/** Contact.role_category_id */
export type ContactRoleCategory =
	| "owner"
	| "marketing_manager"
	| "media_buyer"
	| "assistant"
	| "billing"
	| "technical";

/** InternalTeamMember.status_category_id */
export type TeamMemberStatusCategory = "active" | "inactive" | "on_leave";

/** AccountAssignment.assignment_type_category_id */
export type AssignmentTypeCategory =
	| "account_manager"
	| "ad_specialist"
	| "comment_moderator"
	| "virtual_assistant";

/** AccountAssignment.entity_type */
export type AssignmentEntityType = "company" | "client_ad" | "boost_order";

/** Offer.offer_type_category_id */
export type OfferTypeCategory =
	| "comment_monitoring"
	| "boost_starter"
	| "boost_pro"
	| "boost_enterprise";

/** Offer.billing_frequency_category_id */
export type BillingFrequencyCategory = "monthly" | "quarterly" | "annual";

/** CompanyPurchase.status_category_id */
export type PurchaseStatusCategory =
	| "active"
	| "expired"
	| "cancelled"
	| "pending"
	| "past_due";

/** CompanyPurchase.capacity_unit_category_id */
export type CapacityUnitCategory =
	| "comments"
	| "boost_orders"
	| "monitored_ads";

/** ClientAd.status_category_id */
export type ClientAdStatusCategory =
	| "active"
	| "paused"
	| "completed"
	| "flagged"
	| "archived";

/** ClientAd.niche_category_id */
export type NicheCategory =
	| "supplements"
	| "fitness"
	| "skincare"
	| "saas"
	| "ecommerce"
	| "coaching"
	| "finance"
	| "real_estate"
	| "education"
	| "food_beverage"
	| "fashion"
	| "tech_gadgets"
	| "home_garden"
	| "pet_products"
	| "travel";

/** BoostOrder.engagement_type_category_id */
export type EngagementTypeCategory =
	| "positive_comments"
	| "questions"
	| "testimonials"
	| "emoji_reactions"
	| "mixed";

/** BoostOrder.status_category_id */
export type BoostOrderStatusCategory =
	| "pending"
	| "in_progress"
	| "completed"
	| "cancelled"
	| "failed"
	| "partially_completed";

/** Comment.source_type_category_id */
export type CommentSourceTypeCategory =
	| "scheduled"
	| "monitored"
	| "response";

/** Comment.status_category_id */
export type CommentStatusCategory =
	| "pending"
	| "posted"
	| "failed"
	| "hidden"
	| "deleted"
	| "flagged";

/** Comment.sentiment_category_id */
export type CommentSentimentCategory =
	| "positive"
	| "negative"
	| "neutral"
	| "question"
	| "spam";

/** Comment.action_category_id */
export type CommentActionCategory =
	| "none"
	| "hide"
	| "respond"
	| "escalate"
	| "flag_review";

/** Comment.fulfillment_method_category_id */
export type CommentFulfillmentMethodCategory =
	| "manual"
	| "ai_generated"
	| "template"
	| "auto_response";

/** Profile.status_category_id */
export type ProfileStatusCategory =
	| "active"
	| "warming"
	| "cooldown"
	| "banned"
	| "retired";

/** Profile.gender_category_id */
export type ProfileGenderCategory = "male" | "female" | "non_binary";

/** Profile.age_range_category_id */
export type ProfileAgeRangeCategory =
	| "18-24"
	| "25-34"
	| "35-44"
	| "45-54"
	| "55+";

/** Profile.location_category_id */
export type ProfileLocationCategory =
	| "us_east"
	| "us_west"
	| "us_south"
	| "us_midwest"
	| "uk"
	| "canada"
	| "australia"
	| "europe"
	| "southeast_asia";

/** EntityCheck.check_type_category_id */
export type CheckTypeCategory =
	| "quality_review"
	| "compliance_check"
	| "profile_health"
	| "ad_performance"
	| "billing_audit"
	| "comment_quality";

/** EntityCheck.result_category_id */
export type CheckResultCategory = "pass" | "fail" | "warning" | "needs_review";

/** AdBoostRequest.request_type_category_id */
export type RequestTypeCategory =
	| "bug_report"
	| "feature_request"
	| "boost_issue"
	| "billing_inquiry"
	| "account_change"
	| "comment_complaint"
	| "general_support";

/** AdBoostRequest.source_category_id */
export type RequestSourceCategory =
	| "email"
	| "portal"
	| "slack"
	| "whop"
	| "phone"
	| "internal";

/** AdBoostRequest.priority_category_id */
export type RequestPriorityCategory =
	| "low"
	| "medium"
	| "high"
	| "urgent";

/** AdBoostRequest.status_category_id */
export type RequestStatusCategory =
	| "open"
	| "in_progress"
	| "waiting_on_client"
	| "resolved"
	| "closed";

/** AdBoostRequest.raised_by_type */
export type RaisedByType = "contact" | "internal_team";

/** AdBoostRequest.related_entity_type */
export type RelatedEntityType =
	| "client_ad"
	| "boost_order"
	| "comment"
	| "company_purchase"
	| "profile"
	| null;

/** Payment.direction_category_id */
export type PaymentDirectionCategory = "incoming" | "outgoing";

/** Payment.payment_method_category_id */
export type PaymentMethodCategory =
	| "credit_card"
	| "bank_transfer"
	| "whop"
	| "paypal"
	| "crypto";

/** Payment.status_category_id */
export type PaymentStatusCategory =
	| "pending"
	| "completed"
	| "failed"
	| "refunded";

// ------------------------------------------------------------
// Entity interfaces
// ------------------------------------------------------------

export interface Company {
	id: string;
	full_name: string;
	email: string;
	phone: string | null;
	website: string | null;
	is_client: boolean;
	is_vendor: boolean;
	status_category_id: CompanyStatusCategory;
	source_category_id: CompanySourceCategory;
	vendor_type_category_id: VendorTypeCategory;
	meta_account_connected: boolean;
	meta_access_token: string | null;
	whop_customer_id: string | null;
	internal_notes: string | null;
	created_at: string;
}

export interface Contact {
	id: string;
	company_id: string;
	full_name: string;
	email: string;
	phone: string | null;
	role_category_id: ContactRoleCategory;
	is_primary: boolean;
	internal_notes: string | null;
}

export interface InternalTeamMember {
	id: string;
	full_name: string;
	email: string;
	phone: string | null;
	job_title: string;
	status_category_id: TeamMemberStatusCategory;
}

export interface AccountAssignment {
	id: string;
	company_id: string;
	internal_team_id: string;
	entity_type: AssignmentEntityType;
	assignment_type_category_id: AssignmentTypeCategory;
}

export interface Offer {
	id: string;
	name: string;
	description: string;
	offer_type_category_id: OfferTypeCategory;
	price: number;
	currency: string;
	billing_frequency_category_id: BillingFrequencyCategory;
	credits_included: number;
	is_active: boolean;
}

export interface CompanyPurchase {
	id: string;
	company_id: string;
	offer_id: string;
	status_category_id: PurchaseStatusCategory;
	capacity_total: number;
	capacity_unit_category_id: CapacityUnitCategory;
	start_date: string;
	end_date: string | null;
	whop_subscription_id: string | null;
}

export interface ClientAd {
	id: string;
	company_id: string;
	ad_url: string;
	ad_platform_id: string;
	product_type: string;
	niche_category_id: NicheCategory;
	target_audience_description: string;
	status_category_id: ClientAdStatusCategory;
	monitoring_enabled: boolean;
	auto_hide_negative: boolean;
	auto_respond_positive: boolean;
	auto_respond_url: string | null;
	internal_notes: string | null;
	created_at: string;
}

export interface BoostOrder {
	id: string;
	company_id: string;
	client_ad_id: string;
	company_purchase_id: string;
	order_number: string;
	engagement_type_category_id: EngagementTypeCategory;
	comments_requested: number;
	status_category_id: BoostOrderStatusCategory;
	internal_notes: string | null;
	created_at: string;
}

export interface Comment {
	id: string;
	client_ad_id: string;
	boost_order_id: string | null;
	profile_id: string | null;
	source_type_category_id: CommentSourceTypeCategory;
	comment_text: string;
	meta_comment_id: string | null;
	commenter_name: string | null;
	status_category_id: CommentStatusCategory;
	sentiment_category_id: CommentSentimentCategory;
	action_category_id: CommentActionCategory;
	fulfillment_method_category_id: CommentFulfillmentMethodCategory | null;
	response_comment_id: string | null;
	parent_comment_id: string | null;
	scheduled_at: string | null;
	detected_at: string | null;
	internal_notes: string | null;
	created_at: string;
}

export interface Profile {
	id: string;
	profile_name: string;
	status_category_id: ProfileStatusCategory;
	gender_category_id: ProfileGenderCategory;
	age_range_category_id: ProfileAgeRangeCategory;
	location_category_id: ProfileLocationCategory;
	persona_description: string;
	multilogin_profile_id: string | null;
	proxy_id: string | null;
	proxy_address: string | null;
	supplier_id: string | null;
	max_daily_actions: number;
	actions_last_24h: number;
	internal_notes: string | null;
	created_at: string;
}

export interface AdMetric {
	id: string;
	client_ad_id: string;
	snapshot_date: string;
	cpm: number;
	cpa: number;
	ctr: number;
	engagement_rate: number;
	impressions: number;
	likes: number;
	comments_count: number;
	shares: number;
	spend: number;
	captured_at: string;
}

export interface EntityCheck {
	id: string;
	entity_type: string;
	entity_id: string;
	check_type_category_id: CheckTypeCategory;
	result_category_id: CheckResultCategory;
	checked_by_id: string;
	findings: string | null;
	created_at: string;
}

export interface AdBoostRequest {
	id: string;
	company_id: string;
	request_number: string;
	request_type_category_id: RequestTypeCategory;
	source_category_id: RequestSourceCategory;
	raised_by_type: RaisedByType;
	raised_by_id: string;
	title: string;
	description: string;
	priority_category_id: RequestPriorityCategory;
	status_category_id: RequestStatusCategory;
	related_entity_type: RelatedEntityType;
	related_entity_id: string | null;
	resolution: string | null;
	internal_notes: string | null;
	created_at: string;
}

export interface Payment {
	id: string;
	company_id: string;
	company_purchase_id: string | null;
	direction_category_id: PaymentDirectionCategory;
	amount: number;
	currency: string;
	payment_method_category_id: PaymentMethodCategory;
	status_category_id: PaymentStatusCategory;
	reference: string | null;
	created_at: string;
}
