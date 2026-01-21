export default function UpcomingEvents(){
    return(
        <div className="w-80 bg-white rounded-xl p-4 border">
            <h3 className="font-semibold mb-3">Upcoming</h3>
             <EventCard title="Meeting with team" time="10:00 - 11.00 AM"/>
             <EventCard title="Project submission" time="12.00 - 03.00 AM"/>
             <EventCard title="Client call" time="04.00 - 05.00 PM"/>
             <EventCard title="Design review" time="06.00 - 07.00 PM"/>
             
        </div>
    )
}
function EventCard({title,time}:{title:string,time:string}){
    return(
    <div className="bg-muted p-3 rounded-lg mb-2">
        <h4 className="text-sm font-medium">{title}</h4>
        <p className="text-xs text-muted-foreground">{time}</p>
    </div>
    )
}