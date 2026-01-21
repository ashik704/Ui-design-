const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
export default function CalendarGrid(){
    return(
        
        <div>
            <div>
                <h2 className="text-lg font-semibold mb-4">Months 2026</h2>
                <div className="grid grid-cols-7 gap-2">
                    {WEEK_DAYS.map(day=>(
                        <div key={day} className="inline-block w-12 text-center font-medium text-muted-foreground">
                            {day}
                        </div>
                    ))}
                </div>
            </div>
            <div className="grid grid-cols-7 gap-2">
            {Array.from({length:30}).map((_,i)=>(
                <div key={i} className="border rounded-lg p-2 h-24 text-sm">
                    <span className="text-muted-foreground">{i+1}</span>
                    <div className="mt-2 space-y-1">
                        <span className="block bg-yellow-200 text-xs px-2 rounded">02</span>
                        <span className="block bg-blue-200 text-xs px-2 rounded">03</span>
                    </div>
                </div>
            ))}

        </div>
        </div>
    )
}