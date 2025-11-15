import { Send, MessageCircle, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="fixed bottom-0 right-0 left-0 bg-primary text-white py-4 px-8 z-40">
      <div className="flex items-center justify-between">
        <div className="flex gap-6">
          <a href="#" className="hover:opacity-80 transition-opacity">
            <Instagram className="w-6 h-6" />
          </a>
          <a href="#" className="hover:opacity-80 transition-opacity">
            <MessageCircle className="w-6 h-6" />
          </a>
          <a href="#" className="hover:opacity-80 transition-opacity">
            <Send className="w-6 h-6" />
          </a>
        </div>
        
        <p className="text-sm">تمام حقوق مادی و معنوی کدد محفوظ و متعلق به نشر نیایت است</p>
      </div>
    </footer>
  );
};

export default Footer;
