import { User } from "lucide-react";
import { Button } from "./ui/button";

const Header = () => {
  return (
    <header className="fixed top-0 right-0 left-0 bg-white border-b border-border z-[60] px-8 py-2">
      <div className="flex items-center justify-between">
        {/* Logo - Left Side */}
        <div className="flex items-center gap-2">
          <div className="w-12 h-12 bg-gradient-to-br from-[#E94560] to-[#FF6B6B] rounded-lg flex items-center justify-center">
            <span className="text-white text-xl font-bold">گ</span>
          </div>
          <div className="text-left">
            <div className="text-xs text-muted-foreground">کلاس‌های آموزشی</div>
            <div className="text-base font-bold text-[#E94560]">استاندارد سازی ثبت</div>
          </div>
        </div>

        {/* User Button - Right Side */}
        <Button variant="outline" className="flex items-center gap-2 rounded-lg px-4 py-1 border-2 border-primary text-primary hover:bg-primary hover:text-white">
          <User className="w-4 h-4" />
          <span className="font-medium">نام کاربری</span>
        </Button>
      </div>
    </header>
  );
};

export default Header;
