import { ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { challenges } from '@/lib/data';

export default function ChallengesPage() {
  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Weekly Challenges
          </h1>
          <p className="text-muted-foreground">
            Foster discipline, build your legacy.
          </p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {challenges.map((challenge) => (
          <Card key={challenge.id} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4 space-y-0">
               <div className="rounded-full border border-primary/50 bg-primary/10 p-3">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <CardTitle>{challenge.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{challenge.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
