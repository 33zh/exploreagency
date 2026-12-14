import {NextResponse} from "next/server";
export async function POST(){return NextResponse.json({error:"Contact delivery is not configured. Set a verified email delivery provider before accepting submissions."},{status:503});}
