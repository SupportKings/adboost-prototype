// ============================================================
// AdBoost Prototype – Comprehensive Mock Data
// ============================================================
// All IDs use readable prefixes (comp-001, bo-001, etc.)
// Foreign keys are cross-referenced and always resolve.
// Dates span June 2025 – February 2026.
// ============================================================

import type {
	AccountAssignment,
	AdBoostRequest,
	AdMetric,
	BoostOrder,
	ClientAd,
	Comment,
	Company,
	CompanyPurchase,
	Contact,
	EntityCheck,
	InternalTeamMember,
	Offer,
	Payment,
	Profile,
} from "../types";

// ============================================================
// Helper: pad ID
// ============================================================
function pid(prefix: string, n: number): string {
	return `${prefix}-${String(n).padStart(3, "0")}`;
}

// ============================================================
// 1. COMPANIES (40 total)
// ============================================================

const clientNames: Array<{
	name: string;
	email: string;
	website: string;
	niche: string;
}> = [
	{
		name: "GlowUp Skincare",
		email: "hello@glowupskincare.com",
		website: "https://glowupskincare.com",
		niche: "skincare",
	},
	{
		name: "IronPath Fitness",
		email: "info@ironpathfitness.com",
		website: "https://ironpathfitness.com",
		niche: "fitness",
	},
	{
		name: "PureVita Supplements",
		email: "support@purevita.co",
		website: "https://purevita.co",
		niche: "supplements",
	},
	{
		name: "ZenFlow Yoga",
		email: "contact@zenflow.io",
		website: "https://zenflow.io",
		niche: "coaching",
	},
	{
		name: "NovaByte SaaS",
		email: "sales@novabyte.io",
		website: "https://novabyte.io",
		niche: "saas",
	},
	{
		name: "TrueGrit Athletics",
		email: "team@truegrit.fit",
		website: "https://truegrit.fit",
		niche: "fitness",
	},
	{
		name: "BrightSmile Dental",
		email: "admin@brightsmile.com",
		website: "https://brightsmile.com",
		niche: "ecommerce",
	},
	{
		name: "AlphaLean Nutrition",
		email: "hi@alphalean.com",
		website: "https://alphalean.com",
		niche: "supplements",
	},
	{
		name: "UrbanNest Home",
		email: "hello@urbannest.co",
		website: "https://urbannest.co",
		niche: "home_garden",
	},
	{
		name: "PetPalace Co",
		email: "woof@petpalace.com",
		website: "https://petpalace.com",
		niche: "pet_products",
	},
	{
		name: "FreshBrew Coffee",
		email: "beans@freshbrew.co",
		website: "https://freshbrew.co",
		niche: "food_beverage",
	},
	{
		name: "PixelForge Design",
		email: "create@pixelforge.io",
		website: "https://pixelforge.io",
		niche: "saas",
	},
	{
		name: "DermaClear Labs",
		email: "info@dermaclear.com",
		website: "https://dermaclear.com",
		niche: "skincare",
	},
	{
		name: "EliteCoach Pro",
		email: "coach@elitecoachpro.com",
		website: "https://elitecoachpro.com",
		niche: "coaching",
	},
	{
		name: "VoltEdge Tech",
		email: "hello@voltedge.io",
		website: "https://voltedge.io",
		niche: "tech_gadgets",
	},
	{
		name: "OceanBreeze Travel",
		email: "book@oceanbreezetravel.com",
		website: "https://oceanbreezetravel.com",
		niche: "travel",
	},
	{
		name: "LiftHeavy Gear",
		email: "sales@liftheavygear.com",
		website: "https://liftheavygear.com",
		niche: "fitness",
	},
	{
		name: "MindShift Academy",
		email: "learn@mindshiftacademy.com",
		website: "https://mindshiftacademy.com",
		niche: "education",
	},
	{
		name: "AuraGlow Beauty",
		email: "glow@auraglow.co",
		website: "https://auraglow.co",
		niche: "skincare",
	},
	{
		name: "QuickFund Finance",
		email: "invest@quickfund.com",
		website: "https://quickfund.com",
		niche: "finance",
	},
	{
		name: "ThreadLine Fashion",
		email: "style@threadline.co",
		website: "https://threadline.co",
		niche: "fashion",
	},
	{
		name: "FuelMax Energy",
		email: "power@fuelmax.co",
		website: "https://fuelmax.co",
		niche: "supplements",
	},
	{
		name: "CloudStack AI",
		email: "ai@cloudstack.dev",
		website: "https://cloudstack.dev",
		niche: "saas",
	},
	{
		name: "WildTrail Outdoors",
		email: "explore@wildtrail.com",
		website: "https://wildtrail.com",
		niche: "ecommerce",
	},
	{
		name: "SnapFit Wearables",
		email: "wear@snapfit.io",
		website: "https://snapfit.io",
		niche: "tech_gadgets",
	},
	{
		name: "BellaVita Foods",
		email: "eat@bellavita.co",
		website: "https://bellavita.co",
		niche: "food_beverage",
	},
	{
		name: "PropEdge Realty",
		email: "homes@propedge.com",
		website: "https://propedge.com",
		niche: "real_estate",
	},
	{
		name: "NutriBlend Co",
		email: "blend@nutriblend.com",
		website: "https://nutriblend.com",
		niche: "supplements",
	},
	{
		name: "ClearView Optics",
		email: "see@clearviewoptics.com",
		website: "https://clearviewoptics.com",
		niche: "ecommerce",
	},
	{
		name: "LaunchPad Digital",
		email: "grow@launchpad.digital",
		website: "https://launchpad.digital",
		niche: "saas",
	},
];

const vendorData: Array<{
	name: string;
	email: string;
	website: string;
	vendor_type: "profile_supplier" | "proxy_provider" | "llm_provider";
}> = [
	{
		name: "ProfileFarm Pro",
		email: "sales@profilefarm.pro",
		website: "https://profilefarm.pro",
		vendor_type: "profile_supplier",
	},
	{
		name: "SocialProxy Networks",
		email: "support@socialproxy.net",
		website: "https://socialproxy.net",
		vendor_type: "proxy_provider",
	},
	{
		name: "BotForge Supply",
		email: "orders@botforge.supply",
		website: "https://botforge.supply",
		vendor_type: "profile_supplier",
	},
	{
		name: "ProxyShield",
		email: "info@proxyshield.io",
		website: "https://proxyshield.io",
		vendor_type: "proxy_provider",
	},
	{
		name: "NeuralText AI",
		email: "api@neuraltext.ai",
		website: "https://neuraltext.ai",
		vendor_type: "llm_provider",
	},
	{
		name: "CommentCraft AI",
		email: "hello@commentcraft.ai",
		website: "https://commentcraft.ai",
		vendor_type: "profile_supplier",
	},
	{
		name: "ProxyHaven",
		email: "support@proxyhaven.com",
		website: "https://proxyhaven.com",
		vendor_type: "proxy_provider",
	},
	{
		name: "SynthMind Labs",
		email: "research@synthmind.ai",
		website: "https://synthmind.ai",
		vendor_type: "llm_provider",
	},
	{
		name: "AvatarMill",
		email: "bulk@avatarmill.com",
		website: "https://avatarmill.com",
		vendor_type: "profile_supplier",
	},
	{
		name: "StealthRoute Proxies",
		email: "anon@stealthroute.net",
		website: "https://stealthroute.net",
		vendor_type: "proxy_provider",
	},
];

const sources: Array<
	"referral" | "organic" | "paid_ad" | "partner" | "outbound" | "whop"
> = ["referral", "organic", "paid_ad", "partner", "outbound", "whop"];

export const companies: Company[] = [
	// 30 client companies
	...clientNames.map((c, i) => ({
		id: pid("comp", i + 1),
		full_name: c.name,
		email: c.email,
		phone: i % 3 === 0 ? `+1-555-${String(1000 + i).slice(-4)}-${String(2000 + i * 7).slice(-4)}` : null,
		website: c.website,
		is_client: true,
		is_vendor: false,
		status_category_id:
			i < 24
				? ("active" as const)
				: i < 27
					? ("onboarding" as const)
					: i < 29
						? ("inactive" as const)
						: ("churned" as const),
		source_category_id: sources[i % sources.length],
		vendor_type_category_id: null,
		meta_account_connected: i < 22,
		meta_access_token: i < 22 ? `EAABs...mock_token_${i + 1}` : null,
		whop_customer_id: i < 20 ? `whop_cust_${String(i + 1).padStart(3, "0")}` : null,
		internal_notes:
			i % 5 === 0
				? "VIP client — prioritize support requests"
				: i % 7 === 0
					? "Has expressed interest in upgrading plan"
					: null,
		created_at: `2025-${String(6 + Math.floor(i / 5)).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}T10:00:00Z`,
	})),
	// 10 vendor companies (indices 31-40)
	...vendorData.map((v, i) => ({
		id: pid("comp", 31 + i),
		full_name: v.name,
		email: v.email,
		phone: `+1-555-${String(3000 + i).slice(-4)}-${String(4000 + i * 3).slice(-4)}`,
		website: v.website,
		is_client: false,
		is_vendor: true,
		status_category_id: "active" as const,
		source_category_id: "partner" as const,
		vendor_type_category_id: v.vendor_type,
		meta_account_connected: false,
		meta_access_token: null,
		whop_customer_id: null,
		internal_notes:
			i === 0
				? "Primary profile supplier — high quality"
				: i === 1
					? "Best US residential proxies"
					: null,
		created_at: `2025-06-${String(1 + i).padStart(2, "0")}T09:00:00Z`,
	})),
];

// ============================================================
// 2. CONTACTS (55 total – 1 to 3 per client company)
// ============================================================

const firstNames = [
	"Alex",
	"Jordan",
	"Taylor",
	"Morgan",
	"Casey",
	"Jamie",
	"Riley",
	"Quinn",
	"Avery",
	"Drew",
	"Skyler",
	"Reese",
	"Blake",
	"Cameron",
	"Dakota",
	"Harper",
	"Emery",
	"Finley",
	"Sage",
	"Parker",
	"Kendall",
	"Logan",
	"Rowan",
	"Hayden",
	"Elliot",
	"Charlie",
	"Sydney",
	"Phoenix",
	"Reagan",
	"Lennox",
];

const lastNames = [
	"Mitchell",
	"Chen",
	"Ramirez",
	"Patel",
	"Kowalski",
	"Okafor",
	"Nguyen",
	"Fernandez",
	"Kim",
	"Hansen",
	"Brooks",
	"Torres",
	"Anderson",
	"Bailey",
	"Clark",
	"Davis",
	"Evans",
	"Foster",
	"Garcia",
	"Harris",
	"Irving",
	"Jackson",
	"Klein",
	"Lee",
	"Martinez",
	"Nelson",
	"Owens",
	"Price",
	"Reed",
	"Stone",
];

const contactRoles: Array<
	| "owner"
	| "marketing_manager"
	| "media_buyer"
	| "assistant"
	| "billing"
	| "technical"
> = [
	"owner",
	"marketing_manager",
	"media_buyer",
	"assistant",
	"billing",
	"technical",
];

const contactRecords: Contact[] = [];
let contactIdx = 1;
for (let ci = 0; ci < 30; ci++) {
	const companyId = pid("comp", ci + 1);
	const companySlug = clientNames[ci].email.split("@")[1].split(".")[0];
	const count = ci < 10 ? 2 : ci < 20 ? 2 : 1; // ~55 total
	for (let j = 0; j < count; j++) {
		const fn = firstNames[(ci + j * 7) % firstNames.length];
		const ln = lastNames[(ci + j * 3) % lastNames.length];
		contactRecords.push({
			id: pid("cont", contactIdx),
			company_id: companyId,
			full_name: `${fn} ${ln}`,
			email: `${fn.toLowerCase()}.${ln.toLowerCase()}@${companySlug}.com`,
			phone:
				j === 0
					? `+1-555-${String(5000 + contactIdx).slice(-4)}-${String(6000 + contactIdx * 2).slice(-4)}`
					: null,
			role_category_id: j === 0 ? "owner" : contactRoles[(ci + j) % contactRoles.length],
			is_primary: j === 0,
			internal_notes: null,
		});
		contactIdx++;
	}
}
export const contacts: Contact[] = contactRecords;

// ============================================================
// 3. INTERNAL TEAM MEMBERS (4)
// ============================================================

export const internalTeamMembers: InternalTeamMember[] = [
	{
		id: "team-001",
		full_name: "Dan Gohan",
		email: "dan@adboost.io",
		phone: "+1-555-0001-0001",
		job_title: "Founder & Account Manager",
		status_category_id: "active",
	},
	{
		id: "team-002",
		full_name: "Jan van Dijk",
		email: "jan@adboost.io",
		phone: "+31-6-12345678",
		job_title: "Operations Lead",
		status_category_id: "active",
	},
	{
		id: "team-003",
		full_name: "Maria Santos",
		email: "maria@adboost.io",
		phone: null,
		job_title: "Virtual Assistant – Comment Operations",
		status_category_id: "active",
	},
	{
		id: "team-004",
		full_name: "Arjun Mehta",
		email: "arjun@adboost.io",
		phone: null,
		job_title: "Virtual Assistant – Profile & QA",
		status_category_id: "active",
	},
];

// ============================================================
// 4. ACCOUNT ASSIGNMENTS (35)
// ============================================================

const assignmentRecords: AccountAssignment[] = [];
let assignIdx = 1;
for (let ci = 0; ci < 30; ci++) {
	const companyId = pid("comp", ci + 1);
	// Dan manages first 15, Jan manages next 15
	assignmentRecords.push({
		id: pid("aa", assignIdx++),
		company_id: companyId,
		internal_team_id: ci < 15 ? "team-001" : "team-002",
		entity_type: "company",
		assignment_type_category_id: "account_manager",
	});
}
// 5 extra specialist assignments
for (let i = 0; i < 5; i++) {
	assignmentRecords.push({
		id: pid("aa", assignIdx++),
		company_id: pid("comp", i + 1),
		internal_team_id: i < 3 ? "team-003" : "team-004",
		entity_type: "client_ad",
		assignment_type_category_id: "comment_moderator",
	});
}
export const accountAssignments: AccountAssignment[] = assignmentRecords;

// ============================================================
// 5. OFFERS (4)
// ============================================================

export const offers: Offer[] = [
	{
		id: "offer-001",
		name: "Comment Monitoring",
		description:
			"Real-time monitoring of Facebook ad comments with sentiment analysis. Includes auto-hide negative and auto-respond positive options.",
		offer_type_category_id: "comment_monitoring",
		price: 50,
		currency: "USD",
		billing_frequency_category_id: "monthly",
		credits_included: 10,
		is_active: true,
	},
	{
		id: "offer-002",
		name: "Boost Starter",
		description:
			"500 comments per month across up to 5 ads. Ideal for small-scale DTC brands testing social proof.",
		offer_type_category_id: "boost_starter",
		price: 500,
		currency: "USD",
		billing_frequency_category_id: "monthly",
		credits_included: 500,
		is_active: true,
	},
	{
		id: "offer-003",
		name: "Boost Pro",
		description:
			"1500 comments per month across unlimited ads. Priority queue and AI-generated comment variants.",
		offer_type_category_id: "boost_pro",
		price: 1500,
		currency: "USD",
		billing_frequency_category_id: "monthly",
		credits_included: 1500,
		is_active: true,
	},
	{
		id: "offer-004",
		name: "Boost Enterprise",
		description:
			"5000 comments per month with dedicated account manager, custom personas, and white-glove onboarding.",
		offer_type_category_id: "boost_enterprise",
		price: 5000,
		currency: "USD",
		billing_frequency_category_id: "monthly",
		credits_included: 5000,
		is_active: true,
	},
];

// ============================================================
// 6. COMPANY PURCHASES (35)
// ============================================================

const purchaseRecords: CompanyPurchase[] = [];
const offerDistribution = [
	"offer-001",
	"offer-002",
	"offer-002",
	"offer-003",
	"offer-003",
	"offer-003",
	"offer-004",
];
const offerCreditsMap: Record<string, number> = {
	"offer-001": 10,
	"offer-002": 500,
	"offer-003": 1500,
	"offer-004": 5000,
};
const capacityUnitMap: Record<string, "comments" | "boost_orders" | "monitored_ads"> = {
	"offer-001": "monitored_ads",
	"offer-002": "comments",
	"offer-003": "comments",
	"offer-004": "comments",
};

for (let i = 0; i < 35; i++) {
	const companyIdx = i < 30 ? i : i - 5; // some companies have 2 purchases
	const offerId = offerDistribution[i % offerDistribution.length];
	const monthOffset = Math.floor(i / 5);
	const startMonth = 6 + monthOffset;
	const startYear = startMonth > 12 ? 2026 : 2025;
	const actualMonth = startMonth > 12 ? startMonth - 12 : startMonth;
	purchaseRecords.push({
		id: pid("cp", i + 1),
		company_id: pid("comp", companyIdx + 1),
		offer_id: offerId,
		status_category_id:
			i < 28
				? "active"
				: i < 31
					? "expired"
					: i < 33
						? "cancelled"
						: "pending",
		capacity_total: offerCreditsMap[offerId],
		capacity_unit_category_id: capacityUnitMap[offerId],
		start_date: `${startYear}-${String(actualMonth).padStart(2, "0")}-01T00:00:00Z`,
		end_date:
			i < 28
				? null
				: `${startYear}-${String(actualMonth + 1 > 12 ? 1 : actualMonth + 1).padStart(2, "0")}-01T00:00:00Z`,
		whop_subscription_id: i < 20 ? `whop_sub_${String(i + 1).padStart(3, "0")}` : null,
	});
}
export const companyPurchases: CompanyPurchase[] = purchaseRecords;

// ============================================================
// 7. CLIENT ADS (70)
// ============================================================

const productTypes = [
	"Collagen Peptides",
	"Retinol Serum",
	"Pre-Workout Formula",
	"Yoga Mat Bundle",
	"CRM Software",
	"Resistance Bands",
	"Teeth Whitening Kit",
	"Protein Powder",
	"Smart Planter",
	"Dog Supplement",
	"Cold Brew Kit",
	"Logo Design Tool",
	"Acne Treatment",
	"Coaching Program",
	"Wireless Earbuds",
	"Beach Vacation Package",
	"Weightlifting Belt",
	"Speed Reading Course",
	"Face Moisturizer",
	"Budgeting App",
	"Streetwear Collection",
	"Fat Burner",
	"AI Writing Assistant",
	"Camping Tent",
	"Fitness Tracker",
	"Pasta Maker",
	"Luxury Condo",
	"Greens Powder",
	"Blue Light Glasses",
	"SEO Audit Tool",
];

const targetAudiences = [
	"Women 25-45 interested in anti-aging skincare",
	"Men 18-35 who go to the gym regularly",
	"Health-conscious adults 30-55",
	"Yoga practitioners and wellness enthusiasts",
	"Small business owners and solopreneurs",
	"Fitness enthusiasts looking for home workout gear",
	"Adults 25-50 concerned about dental aesthetics",
	"Athletes and bodybuilders 20-40",
	"Homeowners interested in indoor gardening",
	"Dog owners concerned about pet health",
	"Coffee enthusiasts who brew at home",
	"Freelance designers and small agencies",
	"Teens and young adults with acne-prone skin",
	"Entrepreneurs seeking business coaching",
	"Tech-savvy consumers 18-35",
	"Couples and families planning vacations",
	"Competitive powerlifters and CrossFitters",
	"College students and professionals seeking self-improvement",
	"Women 20-40 with sensitive skin",
	"Young professionals managing personal finances",
	"Fashion-forward Gen Z and Millennials",
	"Weight loss seekers 25-50",
	"Content creators and marketers",
	"Outdoor adventure enthusiasts 25-45",
	"Fitness tech early adopters",
	"Home cooks and food enthusiasts",
	"Real estate investors and first-time buyers",
	"Health-conscious vegans and vegetarians",
	"Remote workers concerned about eye strain",
	"Digital marketers and SEO professionals",
];

const niches: Array<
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
	| "travel"
> = [
	"skincare",
	"fitness",
	"supplements",
	"coaching",
	"saas",
	"fitness",
	"ecommerce",
	"supplements",
	"home_garden",
	"pet_products",
	"food_beverage",
	"saas",
	"skincare",
	"coaching",
	"tech_gadgets",
	"travel",
	"fitness",
	"education",
	"skincare",
	"finance",
	"fashion",
	"supplements",
	"saas",
	"ecommerce",
	"tech_gadgets",
	"food_beverage",
	"real_estate",
	"supplements",
	"ecommerce",
	"saas",
];

const adRecords: ClientAd[] = [];
for (let i = 0; i < 70; i++) {
	const companyIdx = i < 30 ? i : (i - 30) % 30; // wrap around; some companies have 2-3 ads
	const adNum = String(100000000000000 + i * 1234567890).slice(-15);
	adRecords.push({
		id: pid("ad", i + 1),
		company_id: pid("comp", companyIdx + 1),
		ad_url: `https://www.facebook.com/ads/library/?id=${adNum}`,
		ad_platform_id: "facebook",
		product_type: productTypes[i % productTypes.length],
		niche_category_id: niches[companyIdx % niches.length],
		target_audience_description: targetAudiences[i % targetAudiences.length],
		status_category_id:
			i < 50
				? "active"
				: i < 58
					? "paused"
					: i < 64
						? "completed"
						: i < 68
							? "flagged"
							: "archived",
		monitoring_enabled: i < 55,
		auto_hide_negative: i < 40,
		auto_respond_positive: i < 30,
		auto_respond_url:
			i < 30
				? `https://${clientNames[companyIdx % 30].website.replace("https://", "")}/offer`
				: null,
		internal_notes:
			i % 10 === 0 ? "High performing ad — monitor closely" : null,
		created_at: `2025-${String(6 + Math.floor(i / 10)).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}T12:00:00Z`,
	});
}
export const clientAds: ClientAd[] = adRecords;

// ============================================================
// 8. PROFILES (80)
// ============================================================

const profileFirstNames = [
	"Sarah",
	"Mike",
	"Jessica",
	"David",
	"Emily",
	"Chris",
	"Ashley",
	"Brian",
	"Amanda",
	"Kevin",
	"Megan",
	"Jason",
	"Rachel",
	"Steve",
	"Lauren",
	"Matt",
	"Nicole",
	"Ryan",
	"Samantha",
	"Jake",
	"Brittany",
	"Tyler",
	"Kayla",
	"Brandon",
	"Tiffany",
	"Josh",
	"Amber",
	"Andrew",
	"Danielle",
	"Justin",
	"Heather",
	"Eric",
	"Stephanie",
	"Mark",
	"Christina",
	"Jeff",
	"Michelle",
	"Adam",
	"Lindsay",
	"Scott",
	"Rebecca",
	"Derek",
	"Natalie",
	"Greg",
	"Melissa",
	"Tim",
	"Jen",
	"Tom",
	"Laura",
	"Rob",
	"Allison",
	"Dan",
	"Vanessa",
	"Nick",
	"Caitlin",
	"Joe",
	"Hannah",
	"Ben",
	"Kelsey",
	"Paul",
	"Diana",
	"Sean",
	"Crystal",
	"Kyle",
	"Shannon",
	"Luke",
	"Brooke",
	"Nate",
	"Holly",
	"Will",
	"Courtney",
	"Ian",
	"Paige",
	"Zach",
	"Haley",
	"Connor",
	"Leah",
	"Cole",
	"Alyssa",
	"Ethan",
];

const profileLastNames = [
	"Johnson",
	"Williams",
	"Brown",
	"Davis",
	"Miller",
	"Wilson",
	"Moore",
	"Taylor",
	"Thomas",
	"White",
	"Harris",
	"Martin",
	"Thompson",
	"Robinson",
	"Clark",
	"Lewis",
	"Walker",
	"Hall",
	"Allen",
	"Young",
];

const genders: Array<"male" | "female" | "non_binary"> = [
	"female",
	"male",
	"female",
	"male",
	"female",
	"male",
	"female",
	"male",
	"female",
	"male",
];
const ageRanges: Array<"18-24" | "25-34" | "35-44" | "45-54" | "55+"> = [
	"25-34",
	"25-34",
	"35-44",
	"18-24",
	"35-44",
	"25-34",
	"45-54",
	"25-34",
	"35-44",
	"55+",
];
const locations: Array<
	| "us_east"
	| "us_west"
	| "us_south"
	| "us_midwest"
	| "uk"
	| "canada"
	| "australia"
	| "europe"
	| "southeast_asia"
> = [
	"us_east",
	"us_west",
	"us_south",
	"us_midwest",
	"uk",
	"canada",
	"australia",
	"us_east",
	"us_west",
	"europe",
];

const personas = [
	"Fitness enthusiast who posts workout selfies and supplement reviews",
	"Young mom sharing parenting tips and product recommendations",
	"Tech early adopter who loves gadgets and SaaS tools",
	"Beauty influencer reviewing skincare products",
	"Small business owner interested in marketing tools",
	"Health-conscious vegan sharing meal prep ideas",
	"College student passionate about fashion and trends",
	"Retired professional who enjoys home gardening",
	"Dog lover who shares pet care tips",
	"Adventure traveler posting hiking and camping content",
	"Real estate investor sharing property tips",
	"Coffee enthusiast reviewing different brew methods",
	"CrossFit athlete posting competition results",
	"Yoga teacher sharing mindfulness content",
	"Freelance designer showcasing portfolio work",
	"Finance bro sharing investment strategies",
	"Working professional focused on productivity hacks",
	"New homeowner decorating and renovating",
	"Music festival fan sharing event experiences",
	"Foodie posting restaurant reviews and recipes",
];

const supplierIds = ["comp-031", "comp-033", "comp-036", "comp-039"]; // profile suppliers
const proxyProviderIds = ["comp-032", "comp-034", "comp-037", "comp-040"]; // proxy providers

const profileRecords: Profile[] = [];
for (let i = 0; i < 80; i++) {
	const gender = genders[i % genders.length];
	profileRecords.push({
		id: pid("prof", i + 1),
		profile_name: `${profileFirstNames[i]} ${profileLastNames[i % profileLastNames.length]}`,
		status_category_id:
			i < 55
				? "active"
				: i < 65
					? "warming"
					: i < 72
						? "cooldown"
						: i < 77
							? "banned"
							: "retired",
		gender_category_id: gender,
		age_range_category_id: ageRanges[i % ageRanges.length],
		location_category_id: locations[i % locations.length],
		persona_description: personas[i % personas.length],
		multilogin_profile_id: `ml_${String(i + 1).padStart(4, "0")}`,
		proxy_id: `proxy_${String(i + 1).padStart(4, "0")}`,
		proxy_address: `${45 + (i % 30)}.${120 + (i % 50)}.${10 + (i % 200)}.${1 + (i % 254)}:${8000 + i}`,
		supplier_id: supplierIds[i % supplierIds.length],
		max_daily_actions: 15 + (i % 10),
		actions_last_24h: Math.floor(Math.random() * 20),
		internal_notes:
			i % 15 === 0 ? "High quality profile — use for premium clients" : null,
		created_at: `2025-${String(6 + Math.floor(i / 15)).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}T08:00:00Z`,
	});
}
export const profiles: Profile[] = profileRecords;

// ============================================================
// 9. BOOST ORDERS (120)
// ============================================================

const engagementTypes: Array<
	| "positive_comments"
	| "questions"
	| "testimonials"
	| "emoji_reactions"
	| "mixed"
> = [
	"positive_comments",
	"positive_comments",
	"positive_comments",
	"questions",
	"testimonials",
	"mixed",
	"emoji_reactions",
];

const boostOrderRecords: BoostOrder[] = [];
for (let i = 0; i < 120; i++) {
	const companyIdx = i % 30;
	// Pick an ad that belongs to this company
	const companyAds = adRecords.filter(
		(a) => a.company_id === pid("comp", companyIdx + 1),
	);
	const ad = companyAds[i % companyAds.length] ?? adRecords[i % adRecords.length];
	// Pick a purchase that belongs to this company
	const companyPurchasesList = purchaseRecords.filter(
		(p) => p.company_id === pid("comp", companyIdx + 1),
	);
	const purchase =
		companyPurchasesList[0] ?? purchaseRecords[i % purchaseRecords.length];
	const monthOffset = Math.floor(i / 15);
	const month = 6 + monthOffset;
	const year = month > 12 ? 2026 : 2025;
	const actualMonth = month > 12 ? month - 12 : month;

	boostOrderRecords.push({
		id: pid("bo", i + 1),
		company_id: pid("comp", companyIdx + 1),
		client_ad_id: ad.id,
		company_purchase_id: purchase.id,
		order_number: `BO-${String(year).slice(-2)}${String(actualMonth).padStart(2, "0")}-${String(i + 1).padStart(4, "0")}`,
		engagement_type_category_id: engagementTypes[i % engagementTypes.length],
		comments_requested: [5, 10, 15, 20, 25, 30, 50][i % 7],
		status_category_id:
			i < 80
				? "completed"
				: i < 100
					? "in_progress"
					: i < 110
						? "pending"
						: i < 115
							? "partially_completed"
							: i < 118
								? "cancelled"
								: "failed",
		internal_notes:
			i % 20 === 0
				? "Rush order — client requested priority fulfillment"
				: null,
		created_at: `${year}-${String(actualMonth).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}T14:00:00Z`,
	});
}
export const boostOrders: BoostOrder[] = boostOrderRecords;

// ============================================================
// 10. COMMENTS (820)
// ============================================================

const positiveComments = [
	"This product changed my life! Highly recommend to everyone 🙌",
	"Been using this for 3 months and the results are incredible",
	"Just ordered my second bottle, absolutely love it!",
	"My skin has never looked better. Thank you!",
	"Best purchase I've made all year, hands down",
	"I was skeptical at first but wow, this actually works",
	"5 stars! Already recommended to all my friends",
	"Game changer for my morning routine 💪",
	"Finally found something that actually delivers on its promises",
	"The quality is outstanding. You can tell they use premium ingredients",
	"Obsessed with this! Already seeing results after 2 weeks",
	"Worth every penny. Can't believe I waited so long to try it",
	"My trainer recommended this and I'm so glad I listened",
	"This is exactly what I've been looking for. Amazing product!",
	"Ordered for my whole family — everyone loves it",
	"The packaging is beautiful and the product is even better",
	"Saw this ad and decided to try it — zero regrets!",
	"Honestly shocked at how fast the results came",
	"This brand really cares about quality. You can feel the difference",
	"Already on my third order. This stuff is addictive (in a good way)!",
];

const questionComments = [
	"Does this work for sensitive skin?",
	"What's the recommended dosage per day?",
	"Is there a money-back guarantee?",
	"How long until I see results?",
	"Can I use this with my current medications?",
	"Is this vegan/cruelty-free?",
	"Do you ship internationally?",
	"What flavors do you offer?",
	"Is there a subscription discount?",
	"What makes this different from competitors?",
];

const testimonialComments = [
	"Before I started using this, I was struggling with [problem]. After 30 days, everything changed. Can't recommend enough!",
	"I've tried dozens of similar products. This is the only one that actually worked for me. Thank you!",
	"My doctor actually noticed the improvement and asked what I changed. Told them about this product!",
	"3 months in and I've completely transformed. Down 15 lbs and feeling amazing. This product was the catalyst.",
	"As someone who was extremely skeptical of products like this, I have to eat my words. The results speak for themselves.",
];

const negativeComments = [
	"Didn't work for me at all. Waste of money.",
	"This is clearly a scam. Save your money people.",
	"Ordered 2 weeks ago and still haven't received anything",
	"The ingredients list looks sketchy, no thanks",
	"Had an allergic reaction. Not happy.",
	"Way too expensive for what you get",
	"Looks like all these comments are fake...",
	"Reported this ad. Misleading claims.",
	"Another overpriced snake oil product",
	"Customer service is non-existent. Avoid!",
];

const responseComments = [
	"Thank you so much! We're thrilled to hear about your results 😊",
	"Great question! Yes, our product is suitable for all skin types including sensitive skin.",
	"We appreciate your feedback! Our team is looking into this right away.",
	"Thank you for your support! Use code LOYAL20 for 20% off your next order.",
	"We're sorry to hear about your experience. Please DM us so we can make this right!",
	"Absolutely! We ship worldwide with free express shipping on orders over $50.",
	"That's amazing to hear! Would you mind sharing a before/after photo?",
	"Thanks for asking! The recommended dosage is 2 capsules daily with food.",
	"Yes, we offer a 60-day money-back guarantee, no questions asked!",
	"We'd love to help! Please check your DMs for a follow-up from our support team.",
];

const commentRecords: Comment[] = [];
let commentIdx = 1;

// Scheduled comments (60% = ~492)
for (let i = 0; i < 492; i++) {
	const boIdx = i % 120;
	const bo = boostOrderRecords[boIdx];
	const profIdx = i % 80;
	const isTestimonial = i % 12 === 0;
	const isQuestion = !isTestimonial && i % 8 === 0;
	const commentText = isTestimonial
		? testimonialComments[i % testimonialComments.length]
		: isQuestion
			? questionComments[i % questionComments.length]
			: positiveComments[i % positiveComments.length];
	const sentiment = isTestimonial
		? "positive"
		: isQuestion
			? "question"
			: "positive";

	const monthOffset = Math.floor(i / 60);
	const month = 6 + monthOffset;
	const year = month > 12 ? 2026 : 2025;
	const actualMonth = month > 12 ? month - 12 : month;

	commentRecords.push({
		id: pid("cmt", commentIdx++),
		client_ad_id: bo.client_ad_id,
		boost_order_id: bo.id,
		profile_id: pid("prof", profIdx + 1),
		source_type_category_id: "scheduled",
		comment_text: commentText,
		meta_comment_id:
			i < 400
				? `fb_cmt_${String(i + 1).padStart(8, "0")}`
				: null,
		commenter_name: profileRecords[profIdx].profile_name,
		status_category_id:
			i < 400
				? "posted"
				: i < 450
					? "pending"
					: i < 480
						? "failed"
						: "flagged",
		sentiment_category_id: sentiment,
		action_category_id: "none",
		fulfillment_method_category_id:
			i % 3 === 0
				? "ai_generated"
				: i % 3 === 1
					? "template"
					: "manual",
		response_comment_id: null,
		parent_comment_id: null,
		scheduled_at: `${year}-${String(actualMonth).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}T${String(8 + (i % 14)).padStart(2, "0")}:${String(i % 60).padStart(2, "0")}:00Z`,
		detected_at: null,
		internal_notes: null,
		created_at: `${year}-${String(actualMonth).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}T${String(7 + (i % 14)).padStart(2, "0")}:${String(i % 60).padStart(2, "0")}:00Z`,
	});
}

// Monitored comments (30% = ~246)
for (let i = 0; i < 246; i++) {
	const adIdx = i % 70;
	const ad = adRecords[adIdx];
	const isNegative = i % 4 === 0;
	const isSpam = !isNegative && i % 10 === 0;
	const isQuestion = !isNegative && !isSpam && i % 5 === 0;

	const commentText = isNegative
		? negativeComments[i % negativeComments.length]
		: isSpam
			? "Check out my page for amazing deals! Link in bio 🔥🔥🔥"
			: isQuestion
				? questionComments[i % questionComments.length]
				: positiveComments[i % positiveComments.length];

	const sentiment = isNegative
		? "negative"
		: isSpam
			? "spam"
			: isQuestion
				? "question"
				: "positive";

	const action = isNegative
		? "hide"
		: isSpam
			? "hide"
			: isQuestion
				? "respond"
				: "none";

	const monthOffset = Math.floor(i / 30);
	const month = 6 + monthOffset;
	const year = month > 12 ? 2026 : 2025;
	const actualMonth = month > 12 ? month - 12 : month;

	commentRecords.push({
		id: pid("cmt", commentIdx++),
		client_ad_id: ad.id,
		boost_order_id: null,
		profile_id: null,
		source_type_category_id: "monitored",
		comment_text: commentText,
		meta_comment_id: `fb_mon_${String(i + 1).padStart(8, "0")}`,
		commenter_name: `${profileFirstNames[(i * 3) % profileFirstNames.length]} ${profileLastNames[(i * 2) % profileLastNames.length]}`,
		status_category_id:
			isNegative || isSpam ? "hidden" : "posted",
		sentiment_category_id: sentiment,
		action_category_id: action,
		fulfillment_method_category_id: null,
		response_comment_id: null,
		parent_comment_id: null,
		scheduled_at: null,
		detected_at: `${year}-${String(actualMonth).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}T${String(6 + (i % 16)).padStart(2, "0")}:${String(i % 60).padStart(2, "0")}:00Z`,
		internal_notes:
			isNegative
				? "Auto-hidden by monitoring system"
				: isSpam
					? "Spam detected and hidden"
					: null,
		created_at: `${year}-${String(actualMonth).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}T${String(6 + (i % 16)).padStart(2, "0")}:${String(i % 60).padStart(2, "0")}:00Z`,
	});
}

// Response comments (10% = ~82)
for (let i = 0; i < 82; i++) {
	const adIdx = i % 70;
	const ad = adRecords[adIdx];
	// Response to a monitored comment
	const parentCmtIdx = 492 + (i % 246);
	const parentCmt = commentRecords[parentCmtIdx];

	const monthOffset = Math.floor(i / 10);
	const month = 6 + monthOffset;
	const year = month > 12 ? 2026 : 2025;
	const actualMonth = month > 12 ? month - 12 : month;

	commentRecords.push({
		id: pid("cmt", commentIdx++),
		client_ad_id: ad.id,
		boost_order_id: null,
		profile_id: pid("prof", i % 80 + 1),
		source_type_category_id: "response",
		comment_text: responseComments[i % responseComments.length],
		meta_comment_id:
			i < 70
				? `fb_rsp_${String(i + 1).padStart(8, "0")}`
				: null,
		commenter_name: profileRecords[i % 80].profile_name,
		status_category_id: i < 70 ? "posted" : "pending",
		sentiment_category_id: "positive",
		action_category_id: "respond",
		fulfillment_method_category_id:
			i % 2 === 0 ? "ai_generated" : "auto_response",
		response_comment_id: null,
		parent_comment_id: parentCmt?.id ?? null,
		scheduled_at: null,
		detected_at: null,
		internal_notes: null,
		created_at: `${year}-${String(actualMonth).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}T${String(8 + (i % 14)).padStart(2, "0")}:${String((i * 3) % 60).padStart(2, "0")}:00Z`,
	});
}

export const comments: Comment[] = commentRecords;

// ============================================================
// 11. AD METRICS (250 snapshots)
// ============================================================

const adMetricRecords: AdMetric[] = [];
for (let i = 0; i < 250; i++) {
	const adIdx = i % 70;
	const dayOffset = Math.floor(i / 70);
	const baseDate = new Date(2025, 5, 15); // June 15, 2025
	baseDate.setDate(baseDate.getDate() + dayOffset * 7 + (i % 7));
	const snapshotDate = baseDate.toISOString().split("T")[0];

	// Generate realistic metrics that vary by ad
	const baseCpm = 8 + (adIdx % 15);
	const baseCtr = 1.2 + (adIdx % 20) * 0.15;
	const baseEngagement = 2.5 + (adIdx % 10) * 0.3;
	const baseImpressions = 5000 + adIdx * 200 + Math.floor(Math.random() * 3000);
	const baseLikes = Math.floor(baseImpressions * 0.02);
	const baseComments = Math.floor(baseImpressions * 0.008);
	const baseShares = Math.floor(baseImpressions * 0.003);
	const baseSpend = (baseImpressions / 1000) * baseCpm;

	adMetricRecords.push({
		id: pid("am", i + 1),
		client_ad_id: pid("ad", adIdx + 1),
		snapshot_date: snapshotDate ?? "2025-06-15",
		cpm: Math.round(baseCpm * (0.8 + Math.random() * 0.4) * 100) / 100,
		cpa: Math.round((baseCpm * 2.5 + Math.random() * 10) * 100) / 100,
		ctr: Math.round(baseCtr * (0.85 + Math.random() * 0.3) * 100) / 100,
		engagement_rate:
			Math.round(baseEngagement * (0.9 + Math.random() * 0.2) * 100) / 100,
		impressions: baseImpressions,
		likes: baseLikes + Math.floor(Math.random() * 50),
		comments_count: baseComments + Math.floor(Math.random() * 20),
		shares: baseShares + Math.floor(Math.random() * 10),
		spend: Math.round(baseSpend * 100) / 100,
		captured_at: `${snapshotDate}T23:59:00Z`,
	});
}
export const adMetrics: AdMetric[] = adMetricRecords;

// ============================================================
// 12. ENTITY CHECKS (150)
// ============================================================

const entityTypes = [
	"profile",
	"client_ad",
	"boost_order",
	"comment",
	"company_purchase",
];
const checkTypes: Array<
	| "quality_review"
	| "compliance_check"
	| "profile_health"
	| "ad_performance"
	| "billing_audit"
	| "comment_quality"
> = [
	"profile_health",
	"quality_review",
	"compliance_check",
	"ad_performance",
	"comment_quality",
	"billing_audit",
];
const checkFindings = [
	"All parameters within acceptable range",
	"Minor issues detected — profile engagement rate slightly below threshold",
	"Action required: proxy IP flagged by Meta — rotate immediately",
	"Comment quality score above 90% — excellent performance",
	"Ad performance declining — recommend creative refresh",
	"Billing discrepancy found — overcharge of $12.50 needs credit",
	"Profile warming schedule on track — ready for full deployment next week",
	"Compliance check passed — all comments within platform guidelines",
	"Warning: 3 failed comment posts in last 24 hours — investigate proxy",
	null,
];

const entityCheckRecords: EntityCheck[] = [];
for (let i = 0; i < 150; i++) {
	const entType = entityTypes[i % entityTypes.length];
	let entityId: string;
	switch (entType) {
		case "profile":
			entityId = pid("prof", (i % 80) + 1);
			break;
		case "client_ad":
			entityId = pid("ad", (i % 70) + 1);
			break;
		case "boost_order":
			entityId = pid("bo", (i % 120) + 1);
			break;
		case "comment":
			entityId = pid("cmt", (i % 400) + 1);
			break;
		case "company_purchase":
			entityId = pid("cp", (i % 35) + 1);
			break;
		default:
			entityId = pid("prof", 1);
	}

	const monthOffset = Math.floor(i / 20);
	const month = 7 + monthOffset;
	const year = month > 12 ? 2026 : 2025;
	const actualMonth = month > 12 ? month - 12 : month;

	entityCheckRecords.push({
		id: pid("ec", i + 1),
		entity_type: entType ?? "profile",
		entity_id: entityId,
		check_type_category_id: checkTypes[i % checkTypes.length],
		result_category_id:
			i < 100
				? "pass"
				: i < 125
					? "warning"
					: i < 140
						? "needs_review"
						: "fail",
		checked_by_id:
			i % 4 === 0
				? "team-001"
				: i % 4 === 1
					? "team-002"
					: i % 4 === 2
						? "team-003"
						: "team-004",
		findings: checkFindings[i % checkFindings.length] ?? null,
		created_at: `${year}-${String(actualMonth).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}T${String(9 + (i % 8)).padStart(2, "0")}:00:00Z`,
	});
}
export const entityChecks: EntityCheck[] = entityCheckRecords;

// ============================================================
// 13. REQUESTS (40)
// ============================================================

const requestTitles = [
	"Comments not appearing on my ad",
	"Need to upgrade plan from Starter to Pro",
	"Question about comment scheduling",
	"Billing issue — double charged this month",
	"Can we add more profiles to our campaign?",
	"Ad flagged by Facebook — need help",
	"Request for custom comment templates",
	"Negative comments not being hidden",
	"Want to pause boost orders for 2 weeks",
	"How do I connect my Meta account?",
	"Performance report request for Q3",
	"Comment quality seems lower than usual",
	"Need to change payment method",
	"Request for testimonial-style comments",
	"Auto-respond not working on new ad",
	"Can we target comments in Spanish?",
	"Boost order stuck in pending status",
	"Need refund for cancelled subscription",
	"Feature request: comment analytics dashboard",
	"Issue with proxy rotation on profiles",
	"Want to add team member to portal",
	"Comment delivery slower than expected",
	"Need help setting up monitoring for new ads",
	"Question about enterprise plan features",
	"Profile got banned — need replacement",
	"Request for bulk order discount",
	"Ad metrics not updating",
	"Need to change target audience for comments",
	"Compliance question about comment guidelines",
	"Request for dedicated account manager",
	"Comments appearing with wrong profiles",
	"Need invoice for tax purposes",
	"Want to test different comment styles",
	"Monitoring alerts not working",
	"Request for API access to comment data",
	"Issue with Whop subscription sync",
	"Need to downgrade plan",
	"Comment scheduling timezone issue",
	"Request for competitor analysis feature",
	"General feedback on service quality",
];

const requestDescriptions = [
	"I placed a boost order yesterday but none of the comments have appeared on my Facebook ad yet. The ad ID is in the order details. Can you please check?",
	"Our business has grown and we need more capacity. Please upgrade our subscription to the Pro plan effective immediately.",
	"I'd like to understand how the comment scheduling works. Can comments be scheduled for specific times of day?",
	"I noticed I was charged twice for my January subscription. Please review and issue a refund for the duplicate charge.",
	"We're running a big campaign next month and need additional profile capacity. What are our options?",
	"Facebook flagged one of our ads for policy violation. I believe it's related to comment activity. Can your team investigate?",
	"We'd like to create custom comment templates that match our brand voice. Is this available on our plan?",
	"I have auto-hide enabled but negative comments are still showing up on my ads. Please fix this ASAP.",
	"We're doing a product rebrand and want to temporarily pause all boost orders for 2 weeks.",
	"I'm a new client and having trouble connecting my Meta Business account. The OAuth flow keeps failing.",
	"Can you generate a performance report showing comment engagement impact for our Q3 campaigns?",
	"The last batch of comments seems lower quality — more generic, less specific to our product. Can you review?",
	"My credit card expired and I need to update my payment method to avoid service interruption.",
	"Instead of generic positive comments, we'd like more detailed testimonial-style comments that tell a story.",
	"Just added a new ad to monitoring but the auto-respond feature isn't triggering for positive comments.",
	"We have a significant Spanish-speaking audience. Can profiles comment in Spanish?",
	"Order BO-2601-0089 has been in pending status for 3 days now. Expected turnaround was 24 hours.",
	"I cancelled my subscription last month but I'm still being charged. Please process a refund.",
	"It would be great to have a dashboard showing comment performance analytics — engagement rates, sentiment, etc.",
	"Multiple profiles are showing proxy errors and can't post comments. This is impacting our delivery schedule.",
	"I'd like to invite my marketing manager to access our AdBoost portal. How do I add a new team member?",
	"Comments are taking 48+ hours to appear when we were told turnaround would be 12-24 hours.",
	"We just launched 5 new ads and need monitoring set up for all of them. Can you help configure this?",
	"Considering upgrading to Enterprise. Can you walk me through the additional features and pricing?",
	"One of the profiles assigned to our campaign got banned by Facebook. We need a replacement ASAP.",
	"We're planning a large order of 2000+ comments for a product launch. Is there a bulk discount available?",
	"Ad metrics dashboard shows data from 3 days ago. The captured_at timestamps seem stale.",
	"We're pivoting our product focus and need to update the target audience descriptions for our comment campaigns.",
	"Want to make sure our comment campaigns comply with Facebook's community standards. Can you review?",
	"As we scale up, we'd like a dedicated account manager who understands our brand deeply.",
	"Some comments are appearing from profiles that don't match our target demographic (wrong age range).",
	"Please send an itemized invoice for all charges from July through December 2025.",
	"We'd like to A/B test different comment styles — more casual vs professional — across our ads.",
	"I have monitoring alerts set up but I'm not receiving notifications when negative comments are detected.",
	"We're building internal analytics and would like API access to pull our comment and engagement data.",
	"My Whop subscription shows active but AdBoost shows my plan as expired. Please sync the systems.",
	"Business is seasonal — need to downgrade from Pro to Starter for the next 3 months.",
	"Our comments are being scheduled in EST but we're targeting Australian audience. Can we adjust the timezone?",
	"Would love a feature that shows what competitors' ads look like and their comment engagement rates.",
	"Overall happy with the service. Some minor suggestions for improvement attached.",
];

const requestTypes: Array<
	| "bug_report"
	| "feature_request"
	| "boost_issue"
	| "billing_inquiry"
	| "account_change"
	| "comment_complaint"
	| "general_support"
> = [
	"boost_issue",
	"account_change",
	"general_support",
	"billing_inquiry",
	"feature_request",
	"boost_issue",
	"feature_request",
	"bug_report",
	"account_change",
	"general_support",
	"feature_request",
	"comment_complaint",
	"account_change",
	"feature_request",
	"bug_report",
	"feature_request",
	"boost_issue",
	"billing_inquiry",
	"feature_request",
	"bug_report",
	"account_change",
	"boost_issue",
	"general_support",
	"general_support",
	"boost_issue",
	"billing_inquiry",
	"bug_report",
	"account_change",
	"general_support",
	"feature_request",
	"bug_report",
	"billing_inquiry",
	"feature_request",
	"bug_report",
	"feature_request",
	"bug_report",
	"account_change",
	"bug_report",
	"feature_request",
	"general_support",
];

const requestSourceList: Array<
	"email" | "portal" | "slack" | "whop" | "phone" | "internal"
> = ["email", "portal", "slack", "whop", "phone", "internal"];

const requestRecords: AdBoostRequest[] = [];
for (let i = 0; i < 40; i++) {
	const companyIdx = i % 30;
	const companyContacts = contactRecords.filter(
		(c) => c.company_id === pid("comp", companyIdx + 1),
	);
	const primaryContact =
		companyContacts.find((c) => c.is_primary) ?? companyContacts[0];
	const isInternal = i % 8 === 0;

	const monthOffset = Math.floor(i / 6);
	const month = 7 + monthOffset;
	const year = month > 12 ? 2026 : 2025;
	const actualMonth = month > 12 ? month - 12 : month;

	let relatedEntityType: "client_ad" | "boost_order" | "comment" | "company_purchase" | "profile" | null = null;
	let relatedEntityId: string | null = null;
	if (i % 4 === 0) {
		relatedEntityType = "client_ad";
		relatedEntityId = pid("ad", (i % 70) + 1);
	} else if (i % 4 === 1) {
		relatedEntityType = "boost_order";
		relatedEntityId = pid("bo", (i % 120) + 1);
	}

	requestRecords.push({
		id: pid("req", i + 1),
		company_id: pid("comp", companyIdx + 1),
		request_number: `REQ-${String(year).slice(-2)}${String(actualMonth).padStart(2, "0")}-${String(i + 1).padStart(4, "0")}`,
		request_type_category_id: requestTypes[i % requestTypes.length],
		source_category_id: requestSourceList[i % requestSourceList.length],
		raised_by_type: isInternal ? "internal_team" : "contact",
		raised_by_id: isInternal
			? ["team-001", "team-002"][i % 2]
			: (primaryContact?.id ?? pid("cont", 1)),
		title: requestTitles[i] ?? `Support request #${i + 1}`,
		description: requestDescriptions[i] ?? "No additional details provided.",
		priority_category_id:
			i < 5
				? "urgent"
				: i < 15
					? "high"
					: i < 30
						? "medium"
						: "low",
		status_category_id:
			i < 15
				? "resolved"
				: i < 25
					? "closed"
					: i < 32
						? "in_progress"
						: i < 37
							? "open"
							: "waiting_on_client",
		related_entity_type: relatedEntityType,
		related_entity_id: relatedEntityId,
		resolution:
			i < 15
				? "Issue investigated and resolved. Client confirmed fix working."
				: i < 25
					? "Request completed and verified by client."
					: null,
		internal_notes:
			i % 7 === 0
				? "High-priority client — escalated to Dan"
				: null,
		created_at: `${year}-${String(actualMonth).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}T${String(9 + (i % 10)).padStart(2, "0")}:30:00Z`,
	});
}
export const requests: AdBoostRequest[] = requestRecords;

// ============================================================
// 14. PAYMENTS (50)
// ============================================================

const paymentRecords: Payment[] = [];
for (let i = 0; i < 50; i++) {
	const companyIdx = i % 30;
	const isOutgoing = i >= 45; // 5 outgoing payments to vendors
	const companyId = isOutgoing
		? pid("comp", 31 + (i % 10))
		: pid("comp", companyIdx + 1);

	// Link to a purchase for this company
	const companyPurchaseList = purchaseRecords.filter(
		(p) => p.company_id === companyId,
	);
	const linkedPurchase = companyPurchaseList[0] ?? null;

	const offerId = linkedPurchase?.offer_id ?? "offer-002";
	const offerPrice =
		offers.find((o) => o.id === offerId)?.price ?? 500;

	const monthOffset = Math.floor(i / 7);
	const month = 6 + monthOffset;
	const year = month > 12 ? 2026 : 2025;
	const actualMonth = month > 12 ? month - 12 : month;

	paymentRecords.push({
		id: pid("pay", i + 1),
		company_id: companyId,
		company_purchase_id: linkedPurchase?.id ?? null,
		direction_category_id: isOutgoing ? "outgoing" : "incoming",
		amount: isOutgoing
			? Math.round((200 + i * 50) * 100) / 100
			: offerPrice,
		currency: "USD",
		payment_method_category_id: isOutgoing
			? "bank_transfer"
			: i % 3 === 0
				? "whop"
				: i % 3 === 1
					? "credit_card"
					: "bank_transfer",
		status_category_id:
			i < 40
				? "completed"
				: i < 45
					? "pending"
					: i < 48
						? "completed"
						: "failed",
		reference:
			i < 20
				? `whop_pay_${String(i + 1).padStart(4, "0")}`
				: i < 40
					? `stripe_ch_${String(i + 1).padStart(6, "0")}`
					: `wire_${String(i + 1).padStart(4, "0")}`,
		created_at: `${year}-${String(actualMonth).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}T16:00:00Z`,
	});
}
export const payments: Payment[] = paymentRecords;

// ============================================================
// HELPER FUNCTIONS
// ============================================================

export function getCompanyById(id: string): Company | undefined {
	return companies.find((c) => c.id === id);
}

export function getContactsByCompanyId(companyId: string): Contact[] {
	return contacts.filter((c) => c.company_id === companyId);
}

export function getClientAdsByCompanyId(companyId: string): ClientAd[] {
	return clientAds.filter((a) => a.company_id === companyId);
}

export function getBoostOrdersByCompanyId(companyId: string): BoostOrder[] {
	return boostOrders.filter((o) => o.company_id === companyId);
}

export function getBoostOrdersByAdId(adId: string): BoostOrder[] {
	return boostOrders.filter((o) => o.client_ad_id === adId);
}

export function getCommentsByBoostOrderId(boostOrderId: string): Comment[] {
	return comments.filter((c) => c.boost_order_id === boostOrderId);
}

export function getCommentsByAdId(adId: string): Comment[] {
	return comments.filter((c) => c.client_ad_id === adId);
}

export function getCommentsByProfileId(profileId: string): Comment[] {
	return comments.filter((c) => c.profile_id === profileId);
}

export function getProfileById(id: string): Profile | undefined {
	return profiles.find((p) => p.id === id);
}

export function getOfferById(id: string): Offer | undefined {
	return offers.find((o) => o.id === id);
}

export function getCompanyPurchasesByCompanyId(
	companyId: string,
): CompanyPurchase[] {
	return companyPurchases.filter((p) => p.company_id === companyId);
}

export function getPaymentsByCompanyId(companyId: string): Payment[] {
	return payments.filter((p) => p.company_id === companyId);
}

export function getRequestsByCompanyId(companyId: string): AdBoostRequest[] {
	return requests.filter((r) => r.company_id === companyId);
}

export function getAccountAssignmentsByCompanyId(
	companyId: string,
): AccountAssignment[] {
	return accountAssignments.filter((a) => a.company_id === companyId);
}

export function getEntityChecksByEntityId(entityId: string): EntityCheck[] {
	return entityChecks.filter((e) => e.entity_id === entityId);
}

export function getAdMetricsByAdId(adId: string): AdMetric[] {
	return adMetrics.filter((m) => m.client_ad_id === adId);
}

export function getInternalTeamMemberById(
	id: string,
): InternalTeamMember | undefined {
	return internalTeamMembers.find((t) => t.id === id);
}

export function getBoostOrderById(id: string): BoostOrder | undefined {
	return boostOrders.find((o) => o.id === id);
}

export function getCommentById(id: string): Comment | undefined {
	return comments.find((c) => c.id === id);
}

export function getClientAdById(id: string): ClientAd | undefined {
	return clientAds.find((a) => a.id === id);
}

export function getRequestById(id: string): AdBoostRequest | undefined {
	return requests.find((r) => r.id === id);
}
