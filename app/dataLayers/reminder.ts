import axios from "axios"
import { toast } from "sonner"

export const processReminder=async(delayMinute:string)=>{

    try {
        const res=await axios.post("/api/reminder", {delayMinute})
       toast.success("Your reminder was processed")
    } catch (error) {
        console.log("failed to process the reminder at Datalayer", error)
    }
}

