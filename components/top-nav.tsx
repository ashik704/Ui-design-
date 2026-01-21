import { Button } from "./ui/button";
import { ModeToggle as ToggleEvent } from "./toggle";
export default function TopNav(){
    const TABS=["Explore Campaigns","My collabs","Calendar","Payments"]
    return(
       <div className="flex gap-2 mb-4">
        <ToggleEvent></ToggleEvent>
        {TABS.map(tab=>(
            <Button key={tab} variant="ghost">{tab}</Button>
        ))}
       </div>

    )
}