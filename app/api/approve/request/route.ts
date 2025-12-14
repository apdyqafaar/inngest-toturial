import { inngest } from "@/app/inngest/client"
import { nanoid } from "nanoid"
import { NextRequest, NextResponse } from "next/server"


export const POST=async(req:NextRequest)=>{
  try {
    const body=await req.json()
     const {action}=body 
     if(!action) return NextResponse.json({message:"action is required"}, {status:400})
      const requestId=nanoid()
     
    const startWorkflow=await inngest.send({
        name:"workflow/start",
        data:{
            action,
            requestId
        }
    })
  

    return NextResponse.json({message:"workflow started please verify",startedId:startWorkflow.ids},{status:201})
  } catch (error) {
    console.log("Error at route of reminder", error)
    return NextResponse.json({message:"internal server error"}, {status:500})
  }
}