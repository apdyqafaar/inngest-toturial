import { inngest } from "@/app/inngest/client"
import { NextRequest, NextResponse } from "next/server"


export const POST=async(req:NextRequest)=>{
  try {
    const body=await req.json()
     const {delayMinute}=body 
     if(!delayMinute) return NextResponse.json({message:"DelayMinute is required"}, {status:400})
     
    const reminder=await inngest.send({
        name:"reminder/schedule",
        data:{
            delayMinute
        }
    })
    console.log("response reminder", reminder)

    return NextResponse.json(reminder)
  } catch (error) {
    console.log("Error at route of reminder", error)
    return NextResponse.json({message:"internal server error"}, {status:500})
  }
}