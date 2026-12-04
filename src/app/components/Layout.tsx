import { Outlet, NavLink, useNavigate } from "react-router";
import {
  LayoutDashboard,
  Settings,
  Trash2,
  ShoppingCart,
  Sprout,
  FlaskConical,
  Leaf,
  HelpCircle,
  Menu,
  X,
  LogOut,
  User,
  Sliders,
  Package,
  TrendingUp
} from "lucide-react";
import { useState, useEffect } from "react";
import { authService } from "../services/authService";
import type { User as UserType } from "../services/authService";

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = authService.getCurrentUser();
    setCurrentUser(user);
  }, []);

  // Define all nav items with role permissions
  const allNavItems = [
    { path: "/app", label: "Dashboard", icon: LayoutDashboard, roles: ['admin'] },
    { path: "/app/monitoring", label: "Machine Monitoring", icon: Settings, roles: ['admin'] },
    { path: "/app/machine-control", label: "Machine Control", icon: Sliders, roles: ['admin'] },
    { path: "/app/waste", label: "Waste Collection", icon: Trash2, roles: ['admin', 'printing_industry'] },
    { path: "/app/marketplace", label: "Marketplace", icon: ShoppingCart, roles: ['customer'] },
    { path: "/app/orders", label: "My Orders", icon: Package, roles: ['customer'] },
    { path: "/app/product-comparison", label: "Compare Products", icon: TrendingUp, roles: ['customer'] },
    { path: "/app/crops", label: "Crop Recommendations", icon: Sprout, roles: ['customer'] },
    { path: "/app/quality", label: "Quality Prediction", icon: FlaskConical, roles: ['customer'] },
    { path: "/app/sustainability", label: "Sustainability", icon: Leaf, roles: ['admin', 'customer', 'printing_industry'] },
    { path: "/app/support", label: "Support", icon: HelpCircle, roles: ['admin', 'customer', 'printing_industry'] },
    { path: "/app/profile", label: "My Profile", icon: User, roles: ['admin', 'customer', 'printing_industry'] },
  ];

  // Filter nav items based on user role
  const navItems = currentUser
    ? allNavItems.filter(item => item.roles.includes(currentUser.role))
    : allNavItems;

  const handleLogout = () => {
    authService.logout();
    navigate("/login");
  };

  return (
    <div className="size-full flex bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col transition-all duration-300 shadow-2xl`}>
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          {sidebarOpen ? (
            <div>
              <h1 className="text-xl font-semibold bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent">REEROOT</h1>
              <p className="text-sm text-blue-300 mt-1">Paper De-Inking Substrate System</p>
            </div>
          ) : (
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">RR</div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/app"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                      isActive
                        ? "bg-gradient-to-r from-blue-500 via-cyan-500 to-sky-500 text-white shadow-lg shadow-blue-500/30"
                        : "text-blue-200 hover:text-white hover:bg-white/10"
                    }`
                  }
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {sidebarOpen && <span className="text-sm">{item.label}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Profile & Logout */}
        <div className="border-t border-white/10">
          <div className={`p-4 ${!sidebarOpen && 'flex flex-col items-center'}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-white" />
              </div>
              {sidebarOpen && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{currentUser?.name || 'User'}</p>
                  <p className="text-xs text-blue-300 truncate">{currentUser?.email || ''}</p>
                </div>
              )}
            </div>
            <button
              onClick={handleLogout}
              className={`${sidebarOpen ? 'w-full' : 'w-10 h-10'} flex items-center justify-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/20 text-blue-300 hover:text-white rounded-lg transition-all duration-200`}
            >
              <LogOut className="w-4 h-4" />
              {sidebarOpen && <span className="text-sm">Logout</span>}
            </button>
          </div>
        </div>

        <div className={`p-4 border-t border-white/10 text-xs text-blue-300 ${!sidebarOpen && 'text-center'}`}>
          {sidebarOpen ? '© 2026 REEROOT System' : '© 2026'}
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}