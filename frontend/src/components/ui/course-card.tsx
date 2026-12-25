interface CourseCardProps {
  course: {
    id: string;
    title: string;
    level: "Beginner" | "Intermediate" | "Advanced";
    duration: string;
    rating: number;
    students: number;
    price: string;
    description: string;
  };
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 hover:bg-gray-50 transition-colors">
      <h3 className="text-lg font-medium text-gray-900">{course.title}</h3>
      <p className="mt-2 text-sm text-gray-500">{course.description}</p>
      <div className="mt-4 flex items-center gap-2">
        <span className="text-sm font-medium text-gray-500">{course.level}</span>
        <Rating rating={course.rating} />
        <span className="text-xs text-gray-400">{course.students} students</span>
      </div>
    </div>
  );
}

interface RatingProps {
  rating: number;
}

function Rating({ rating }: RatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - Math.ceil(rating);

  return (
    <div className="flex items-center gap-0.5">
      {Array(fullStars)
        .fill(null)
        .map((_, i) => (
          <svg key={i} className="w-3 h-3 fill-current text-amber-500" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.57l5.86-1.05L22 9.27l-5.94 2.12L12 5.24l-5.86 1.05L12 4.2l1.18-6.88L2 9.24l6.92-1.56L12 2z" />
          </svg>
        ))}

      {hasHalfStar && (
        <svg key="half" className="w-3 h-3 fill-current text-amber-500" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.57l5.86-1.05L22 9.27l-5.94 2.12L12 5.24l-5.86 1.05L12 4.2l1.18-6.88L2 9.24l6.92-1.56L12 2z" />
        </svg>
      )}

      {Array(emptyStars)
        .fill(null)
        .map((_, i) => (
          <svg key={`empty-${i}`} className="w-3 h-3 fill-current opacity-30" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.57l5.86-1.05L22 9.27l-5.94 2.12L12 5.24l-5.86 1.05L12 4.2l1.18-6.88L2 9.24l6.92-1.56L12 2z" />
          </svg>
        ))}
    </div>
  );
}