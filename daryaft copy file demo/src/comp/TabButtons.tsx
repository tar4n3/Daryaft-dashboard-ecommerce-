import { CreditCard, BookOpen, GraduationCap } from "lucide-react";

const TabButtons = () => {
  const tabs = [
    { icon: CreditCard, label: "کارت پلاس", active: false },
    { icon: BookOpen, label: "جزوه", active: false },
    { icon: GraduationCap, label: "کلاس", active: true },
  ];

  return (
    <div className="flex gap-4 mb-8 justify-center">
      {tabs.map((tab, index) => (
        <button
          key={index}
          className={`flex flex-col items-center gap-3 px-12 py-6 rounded-xl transition-all border-2 ${
            tab.active
              ? "bg-[hsl(var(--sidebar-item-active))] border-primary text-primary shadow-md"
              : "bg-white border-border text-foreground hover:border-primary/50"
          }`}
        >
          <tab.icon className="w-8 h-8" />
          <span className="font-medium text-lg">{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

export default TabButtons;
