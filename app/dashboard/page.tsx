import TopNav from "@/components/top-nav";


import { Calendar } from "lucide-react";
import CalendarGrid from "@/components/calendar/calendar-grid";
import UpcomingEvents from "@/components/calendar/upcoming";
export default function DashboardPage(){
    return(
        <div className="flex gap-6">
            <div className="flex-1">
                <TopNav/>
                <CalendarGrid/>
                
            </div>
            <UpcomingEvents/>
        </div>
    )
}