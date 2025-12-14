"use client"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "./ui/button"
import { useState } from "react"
import { approve, requestWorkFlow } from "@/app/dataLayers/workflow"
const WorkflowComponent = () => {
    const[job, setJob]=useState<string>("")
    const[isVerifyOpen, setIsVerifyOpen]=useState(false)

    const handleWorkflow=()=>{
        if(!job) return
        requestWorkFlow(job)
        setIsVerifyOpen(true)
    }
 
   
  return (
    <div className="p-4 bg-red-100 rounded-lg my-7">
      <div className=" flex items-center gap-4 w-full">
          <Select value={job} onValueChange={setJob} >
  <SelectTrigger className="w-[180px] ">
    <SelectValue placeholder="Select job" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="online">Online</SelectItem>
    <SelectItem value="remote">Remote</SelectItem>
    <SelectItem value="freelancer">Freelancer</SelectItem>
  </SelectContent>
</Select>
<Button variant={"destructive"} onClick={handleWorkflow}>Start</Button>
      </div>

      <AlertDialog onOpenChange={setIsVerifyOpen} open={isVerifyOpen}>
  {/* <AlertDialogTrigger>Open</AlertDialogTrigger> */}
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>verify it</AlertDialogTitle>
      <AlertDialogDescription>
       To sestine the action please verify it
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction onClick={()=>{
        approve()
      }}>Approve</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
    </div>
  )
}

export default WorkflowComponent