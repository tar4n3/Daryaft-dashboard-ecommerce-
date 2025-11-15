import { 
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

const FilterBar = () => {
  const grades = ["دهم", "یازدهم", "دوازدهم", "پیش دانشگاهی"];
  const majors = ["ریاضی", "تجربی", "انسانی"];
  const lessons = [
    "ریاضی",
    "فیزیک",
    "شیمی",
    "زیست شناسی",
    "زبان انگلیسی",
  ];

  return (
    <div className="flex items-center gap-6 mb-6">
      <div className="flex-1">
        <label className="block text-sm font-medium mb-2 text-right">پایه تحصیلی</label>
        <Select>
          <SelectTrigger className="h-10 w-full rounded-lg border-2 border-border bg-background/60 backdrop-blur-md text-right">
            <SelectValue placeholder="پایه تحصیلی" />
          </SelectTrigger>
          <SelectContent className="bg-background/60 backdrop-blur-md border-2 border-border shadow-lg z-[70]" align="end">
            {grades.map((g) => (
              <SelectItem key={g} value={g} className="text-right justify-end pr-8 pl-2">
                {g}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1">
        <label className="block text-sm font-medium mb-2 text-right">رشته تحصیلی</label>
        <Select>
          <SelectTrigger className="h-10 w-full rounded-lg border-2 border-border bg-background/60 backdrop-blur-md text-right">
            <SelectValue placeholder="رشته تحصیلی" />
          </SelectTrigger>
          <SelectContent className="bg-background/60 backdrop-blur-md border-2 border-border shadow-lg z-[70]" align="end">
            {majors.map((m) => (
              <SelectItem key={m} value={m} className="text-right justify-end pr-8 pl-2">
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1">
        <label className="block text-sm font-medium mb-2 text-right">درس</label>
        <Select>
          <SelectTrigger className="h-10 w-full rounded-lg border-2 border-border bg-background/60 backdrop-blur-md text-right">
            <SelectValue placeholder="درس" />
          </SelectTrigger>
          <SelectContent className="bg-background/60 backdrop-blur-md border-2 border-border shadow-lg z-[70]" align="end">
            {lessons.map((l) => (
              <SelectItem key={l} value={l} className="text-right justify-end pr-8 pl-2">
                {l}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default FilterBar;
