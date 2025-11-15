import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import TabButtons from "@/components/TabButtons";
import FilterBar from "@/components/FilterBar";
import CourseCard from "@/components/CourseCard";
import Footer from "@/components/Footer";

const Index = () => {
  const courses = [
    {
      title: "فلسفه و منطق",
      level: "سلاحه",
      instructor: "استاد حمید سوزنی",
      price: "۱,۳۶۵,۰۰۰",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop"
    },
    {
      title: "علوم و فنون",
      level: "سلاحه",
      instructor: "استاد هامون سیطیلی",
      price: "۱,۳۶۵,۰۰۰",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop"
    },
    {
      title: "ریاضی انسانی",
      level: "سلاحه",
      instructor: "استاد صابر سلیمانی",
      price: "۱,۳۶۵,۰۰۰",
      originalPrice: "۱,۵۹۰,۰۰۰",
      discount: "۳۰%",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=300&fit=crop"
    },
    {
      title: "روانشناسی",
      level: "سلاحه",
      instructor: "استاد مهسا عینی",
      price: "۸۴۰,۰۰۰",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=300&fit=crop"
    },
    {
      title: "زیست شناسی",
      level: "سلاحه",
      instructor: "استاد علی محمدی",
      price: "۱,۲۰۰,۰۰۰",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=300&fit=crop"
    },
    {
      title: "شیمی پیش",
      level: "سلاحه",
      instructor: "استاد سارا احمدی",
      price: "۹۵۰,۰۰۰",
      originalPrice: "۱,۲۰۰,۰۰۰",
      discount: "۲۰%",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=300&fit=crop"
    },
    {
      title: "فیزیک",
      level: "سلاحه",
      instructor: "استاد رضا کریمی",
      price: "۱,۱۰۰,۰۰۰",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=300&fit=crop"
    },
    {
      title: "ادبیات فارسی",
      level: "سلاحه",
      instructor: "استاد زهرا حسینی",
      price: "۸۰۰,۰۰۰",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=300&fit=crop"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      
      <main className="mr-20 mt-16 px-8 pb-24">
        <div className="max-w-7xl mx-auto pt-8">
          <h1 className="text-4xl font-bold text-right mb-8">فروشگاه</h1>
          
          <TabButtons />
          <FilterBar />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.map((course, index) => (
              <CourseCard key={index} {...course} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
