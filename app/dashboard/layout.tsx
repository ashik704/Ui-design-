import Sidebar from '@/components/sidebar';
import { ThemeProvider } from '@/components/theme-provider';
export default function DashboardLayout({children}:{children:React.ReactNode}){
return(
   <div className='flex h-screen'>
    <Sidebar/>
    <main className='flex-1 p-6 overflow-auto'>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>{children}</ThemeProvider>
     
    </main>
   </div>
)
}