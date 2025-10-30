'use client';

import { useState, useMemo } from 'react';
import { notFound, useParams } from 'next/navigation';
import { courses } from '@/lib/data';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Headphones, Book, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.courseId as string;
  const course = courses.find((c) => c.id === courseId);

  const [completedWeeks, setCompletedWeeks] = useState<Set<number>>(new Set());

  if (!course) {
    notFound();
  }

  const handleWeekCompletion = (week: number, checked: boolean) => {
    setCompletedWeeks((prev) => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(week);
      } else {
        newSet.delete(week);
      }
      return newSet;
    });
  };

  const progressPercentage = useMemo(() => {
    if (course.totalWeeks === 0) return 0;
    return (completedWeeks.size / course.totalWeeks) * 100;
  }, [completedWeeks.size, course.totalWeeks]);

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <Link href="/dashboard/courses" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        Back to Courses
      </Link>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">{course.title}</CardTitle>
          <CardDescription>{course.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="mb-2 flex justify-between">
              <p className="text-sm font-medium">Your Progress</p>
              <p className="text-sm font-medium">{Math.round(progressPercentage)}%</p>
            </div>
            <Progress value={progressPercentage} aria-label={`${course.title} progress`} />
          </div>
          <Accordion type="single" collapsible className="w-full">
            {course.weeks.map((weekData) => (
              <AccordionItem value={`item-${weekData.week}`} key={weekData.week}>
                <AccordionTrigger>
                  <div className="flex items-center gap-4">
                    <span className="text-primary font-bold">Week {weekData.week}</span>
                    <span className="font-medium text-left">{weekData.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 rounded-md border border-border bg-background/50 p-4">
                    <p className="text-muted-foreground">{weekData.description}</p>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <Button variant="outline" asChild>
                        <a href={weekData.audioUrl} target="_blank" rel="noopener noreferrer">
                          <Headphones className="mr-2 h-4 w-4" />
                          Listen to Audio Lesson
                        </a>
                      </Button>
                      <Button variant="outline" asChild>
                        <a href={weekData.workbookUrl} target="_blank" rel="noopener noreferrer">
                          <Book className="mr-2 h-4 w-4" />
                          Download Workbook
                        </a>
                      </Button>
                    </div>
                    <div className="flex items-center space-x-2 pt-4">
                      <Checkbox
                        id={`week-${weekData.week}`}
                        onCheckedChange={(checked) => handleWeekCompletion(weekData.week, !!checked)}
                        checked={completedWeeks.has(weekData.week)}
                      />
                      <Label htmlFor={`week-${weekData.week}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        Mark as complete
                      </Label>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
