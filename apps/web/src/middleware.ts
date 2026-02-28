import { type NextRequest, NextResponse } from "next/server";

// Prototype mode: no auth checks, allow all routes
export async function middleware(_request: NextRequest) {
	return NextResponse.next();
}

export const config = {
	matcher: ["/", "/dashboard/:path*"],
};
