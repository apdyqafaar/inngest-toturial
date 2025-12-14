"use client"

import { BellRing } from "lucide-react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { processReminder } from "@/app/dataLayers/reminder"
import { useState } from "react"

const ReminderComponent = () => {
    const [input, setInput]=useState("")
    const handleForm= async(e:any)=>{
        e.preventDefault()
        if(!input) return
        await processReminder(input)
    }
  return (
    <form onSubmit={handleForm} className="p-4 bg-green-50 rounded-lg ">
        <p className="text-sm text-gray-500">Enter your delay minute time then we will remind you😊</p>
       <div className="flex items-center py-2 max-w-xl gap-3">
         <Input value={input} onChange={(e)=> setInput(e.target.value)} placeholder="Enter the delayMinute.." name="reminder" type="number"/>
        <Button type="submit" variant={"outline"} className="rounded-full border-0"><BellRing className="text-yellow-600 w-4 h-4"/></Button>
       </div>

    </form>
  )
}

export default ReminderComponent