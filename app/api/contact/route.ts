import {NextRequest,NextResponse} from "next/server";

export async function POST(request:NextRequest) {
  let body:Record<string,unknown>;
  try { body=await request.json(); } catch { return NextResponse.json({error:"Invalid request."},{status:400}); }
  const name=String(body.name||"").trim();
  const email=String(body.email||"").trim();
  const company=String(body.company||"").trim();
  const interest=String(body.interest||"").trim();
  const message=String(body.message||"").trim();
  if(!name||!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({error:"Please provide a name and valid email address."},{status:400});
  const key=process.env.RESEND_API_KEY, from=process.env.RESEND_FROM_EMAIL, to=process.env.CONTACT_TO_EMAIL;
  if(!key||!from||!to) return NextResponse.json({error:"The contact form is not configured yet. Please email the agency directly."},{status:503});
  const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({from,to:[to],reply_to:email,subject:`Website enquiry: ${name}`,text:[`Name: ${name}`,`Email: ${email}`,`Company: ${company}`,`Interest: ${interest}`,"",message].join("\n")})});
  if(!response.ok) return NextResponse.json({error:"We could not send your enquiry. Please try again later."},{status:502});
  return NextResponse.json({ok:true});
}
