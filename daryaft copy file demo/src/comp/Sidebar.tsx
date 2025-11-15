import { BookOpen, GraduationCap, Video, Edit, Store, Settings } from "lucide-react";

const Sidebar = () => {
  const menuItems = [
    { icon: BookOpen, label: "میز مطالعه", active: false },
    { icon: GraduationCap, label: "دوره‌های من", active: false },
    { icon: Video, label: "کلاس ها", active: false },
    { icon: Edit, label: "تکالیف", active: false },
    { icon: Store, label: "فروشگاه", active: true },
  ];

  return (
    <aside className="fixed right-4 top-20 h-[calc(100vh-11rem)] w-[74px] bg-[hsl(var(--sidebar-bg))] flex flex-col items-center py-4 shadow-lg z-50 rounded-2xl">
      {/* Menu Items */}
      <nav className="flex-1 flex flex-col gap-4 mt-8">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg transition-all ${
              item.active
                ? "bg-[hsl(var(--sidebar-item-active))] text-primary"
                : "text-white hover:bg-white/10"
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-medium whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Settings at bottom */}
      <button className="flex flex-col items-center gap-1 px-2 py-2 text-white hover:bg-white/10 rounded-lg transition-all mb-4">
        <Settings className="w-5 h-5" />
      </button>
    </aside>
  );
};

export default Sidebar;
