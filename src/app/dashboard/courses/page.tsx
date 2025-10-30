import Image from 'next/image';
import Link from 'next/link';
import { courses } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function CoursesPage() {
  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Courses
          </h1>
          <p className="text-muted-foreground">
            Select a course to begin your journey of transformation.
          </p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {courses.map((course) => {
          const placeholder = PlaceHolderImages.find(p => p.id === course.image);
          return (
            <Link href={`/dashboard/courses/${course.id}`} key={course.id} className="group">
              <Card className="overflow-hidden transition-all group-hover:shadow-lg group-hover:shadow-primary/20 group-hover:-translate-y-1">
                <CardHeader className="p-0">
                  {placeholder && (
                     <div className="relative h-60 w-full">
                        <Image
                            src={placeholder.imageUrl}
                            alt={course.title}
                            fill
                            className="object-cover"
                            data-ai-hint={placeholder.imageHint}
                        />
                     </div>
                  )}
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="font-headline text-2xl mb-2">{course.title}</CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
