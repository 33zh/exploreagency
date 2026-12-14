import {NextResponse} from "next/server";
export async function POST(){return NextResponse.json({error:"Newsletter storage and delivery are not configured yet."},{status:503});}
