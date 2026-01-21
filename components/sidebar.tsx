import {Home,Calendar,TrendingUp,Settings} from 'lucide-react'
export default function Sidebar(){
    return(
        <aside className='w-64 bg-black text-white p-4 flex flex-col'>
            <h1 className='text-xl font-bold mb-6'>CelebFarm</h1>
            <nav className='space-y-3'>
                <SidebarItem icon={<Home/>} label="Home"/>
                <SidebarItem icon={<TrendingUp/>} label="Trending"/>
                <SidebarItem icon={<Calendar/>} label="Collabaration"/>
            </nav>
            <div className='mt-auto'>
                <SidebarItem icon={<Settings/>} label="Settings"/>
            </div>

        </aside>
    )
}
function SidebarItem({
  icon,
  label,
  active = false,
}: {
  icon: React.ReactNode
  label: string
  active?: boolean
}) {
    return(
        <div className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer ${active?"bg-white/10":"hover:bg-white/5"}`}>
            {icon}
            <span>{label}</span>
        </div>
    )
}