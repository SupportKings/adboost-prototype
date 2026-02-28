"use server";

// Prototype mode: auth disabled, always return mock session
const protoMockSession = {
	session: {
		id: "proto-session",
		userId: "proto-user",
		token: "proto-mock-token",
		expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
		createdAt: new Date(),
		updatedAt: new Date(),
		ipAddress: "127.0.0.1",
		userAgent: "Prototype",
		impersonatedBy: null,
	},
	user: {
		id: "proto-user",
		name: "Prototype User",
		email: "proto@example.com",
		emailVerified: true,
		image: null,
		createdAt: new Date(),
		updatedAt: new Date(),
		role: "admin",
		banned: null,
		banReason: null,
		banExpires: null,
	},
};

//for server side usage in rscs
export const getUser = async () => {
	// Prototype mode: always return mock session (no real auth)
	return protoMockSession;
};
