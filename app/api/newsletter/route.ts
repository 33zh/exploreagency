import {NextRequest,NextResponse} from "next/server";

export async function POST(request:NextRequest) {
  let body:Record<string,unknown>;
  try { body=await request.json(); } catch { return NextResponse.json({error:"Invalid request."},{status:400}); }
  const email=String(body.email||"").trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({error:"Please enter a valid email address."},{status:400});
  const key=process.env.RESEND_API_KEY, from=process.env.RESEND_FROM_EMAIL, to=process.env.NEWSLETTER_TO_EMAIL;
  if(!key||!from||!to) return NextResponse.json({error:"Newsletter sign-up is not configured yet."},{status:503});
  try {
    const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({from,to:[to],reply_to:email,subject:"New website newsletter subscriber",text:`A visitor requested newsletter updates: ${email}`}),signal:AbortSignal.timeout(10000)});
    if(!response.ok) return NextResponse.json({error:"We could not complete your subscription. Please try again later."},{status:502});
    return NextResponse.json({ok:true});
  } catch { return NextResponse.json({error:"The email service is temporarily unavailable."},{status:502}); }
}
