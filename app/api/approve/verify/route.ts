import { inngest } from "@/app/inngest/client"
import { nanoid } from "nanoid"
import { NextRequest, NextResponse } from "next/server"


export const GET=async(req:NextRequest)=>{
  try {
      const requestId=nanoid()

    await inngest.send({
        name:"workfloe/approve",
        data:{
            requestId
        }
    })
  

    return NextResponse.json({message:"You verified it"},{status:201})
  } catch (error) {
    console.log("Error at route of reminder", error)
    return NextResponse.json({message:"internal server error"}, {status:500})
  }
}