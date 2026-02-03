import Sidebar from '../../components/Sidebar'
import Navbar from '../../components/Navbar'
import RequireAuth from '../../components/RequireAuth'

export default function DashboardLayout({ children }) {
  return (
    <RequireAuth>
      <div className="flex h-screen w-screen">
        <Navbar />
        <Sidebar />
        <main className="flex-1 p-6 overflow-auto bg-gray-50 mt-20">
          {children}
        </main>
      </div>
    </RequireAuth>
  )
}
