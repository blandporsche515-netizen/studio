import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { challenges } from '@/lib/data';

export default function DashboardPage() {
  const challengeOfTheWeek = challenges[0];

  return (
    <div className="flex flex-1 flex-col gap-8 p-4 md:p-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Dashboard
        </h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Course Progress</CardTitle>
            <CardDescription>Your journey so far.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>10-Week Foundation</span>
                <span className="font-medium">30%</span>
              </div>
              <Progress value={30} aria-label="10-Week Foundation progress" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>52-Week Deep Dive</span>
                <span className="font-medium">10%</span>
              </div>
              <Progress value={10} aria-label="52-Week Deep Dive progress" />
            </div>
             <Button asChild variant="outline">
              <Link href="/dashboard/courses">
                Continue Learning <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
             <div className="flex items-center gap-2">
                <ShieldCheck className="h-6 w-6 text-primary" />
                <CardTitle>Challenge of the Week</CardTitle>
             </div>
            <CardDescription>{challengeOfTheWeek.title}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{challengeOfTheWeek.description}</p>
            <Button asChild variant="secondary" className="mt-4 w-full">
              <Link href="/dashboard/challenges">
                View All Challenges
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
           <CardHeader>
            <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-primary" />
                <CardTitle>Personalized AI Coach</CardTitle>
             </div>
            <CardDescription>Get content and resources tailored to your goals.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Leverage our AI to get personalized recommendations for lessons, challenges, and resources to accelerate your growth.</p>
            <Button asChild>
              <Link href="/dashboard/recommendations">
                Get Recommendations <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
