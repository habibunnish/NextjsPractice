import { NextResponse } from "next/server"

export async function GET() {
    const posts=[
        {id:1,title:"volume1"},
        {id:2,title:"volume2"}
    ]
    return NextResponse.json(posts)
}