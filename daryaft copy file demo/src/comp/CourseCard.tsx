import { ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";

interface CourseCardProps {
  title: string;
  level: string;
  instructor: string;
  price: string;
  originalPrice?: string;
  discount?: string;
  image: string;
}

const CourseCard = ({ title, level, instructor, price, originalPrice, discount, image }: CourseCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow relative">
      {discount && (
        <div className="absolute top-3 left-3 bg-accent text-white px-3 py-1 rounded-full text-sm font-bold z-10">
          {discount}
        </div>
      )}
      
      <div className="relative h-48 bg-gradient-to-br from-blue-900 to-blue-700 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover opacity-90"
        />
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-foreground mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground mb-3">{level}</p>
        <p className="text-sm text-foreground mb-4">{instructor}</p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="text-left">
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through ml-2">
                {originalPrice} تومان
              </span>
            )}
            <span className="text-lg font-bold text-foreground">{price} تومان</span>
          </div>
        </div>

        <Button className="w-full bg-accent hover:bg-accent/90 text-white font-medium rounded-lg py-3 flex items-center justify-center gap-2">
          <ShoppingCart className="w-5 h-5" />
          <span>افزودن به سبد</span>
        </Button>
      </div>
    </div>
  );
};

export default CourseCard;
