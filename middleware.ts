import { NextRequest, NextResponse } from "next/server";

export function middleware(req:NextRequest) {
    console.log(`[Middleware] ${req.method} request to ${req.nextUrl.pathname}`)
    if(req.nextUrl.pathname.startsWith("/api/protected")) {
        return NextResponse.json({error:"unathorized"},{status:401})
    }
    return NextResponse.next();
}

export const config={
    matcher:["/api/:path*"]
}