import {NextRequest,NextResponse} from "next/server";

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean=(value:unknown,max=2000)=>String(value??"").trim().slice(0,max);

export async function POST(request:NextRequest) {
 let body:Record<string,unknown>;
 try { body=await request.json(); } catch { return NextResponse.json({error:"Invalid request."},{status:400}); }
 const name=clean(body.name,120);
 const email=clean(body.email,254).toLowerCase();
 const company=clean(body.company,160);
 const interest=clean(body.interest,100);
 const message=clean(body.message,4000);
 if(!name||!emailPattern.test(email)) return NextResponse.json({error:"Please provide a name and valid email address."},{status:400});
 if(!message) return NextResponse.json({error:"Please tell us a little about your enquiry."},{status:400});
 const key=process.env.RESEND_API_KEY,from=process.env.RESEND_FROM_EMAIL,to=process.env.CONTACT_TO_EMAIL;
 if(!key||!from||!to) return NextResponse.json({error:"The contact form is not configured yet. Please email the agency directly."},{status:503});
 try {
  const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({from,to:[to],reply_to:email,subject:`Website enquiry: ${name}`,text:[`Name: ${name}`,`Email: ${email}`,`Company: ${company}`,`Interest: ${interest}`,"",message].join("\n")}),signal:AbortSignal.timeout(10000)});
  if(!response.ok) return NextResponse.json({error:"We could not send your enquiry. Please try again later."},{status:502});
  return NextResponse.json({ok:true});
 } catch { return NextResponse.json({error:"The email service is temporarily unavailable."},{status:502}); }
}
