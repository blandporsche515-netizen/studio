'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Book,
  Lightbulb,
  Loader2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  personalizedResourceRecommendation,
  type PersonalizedResourceRecommendationOutput,
} from '@/ai/flows/personalized-resource-recommendation';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  userProgress: z.string().min(10, {
    message: 'Please describe your progress in at least 10 characters.',
  }),
  learningPreferences: z.string().min(10, {
    message: 'Please describe your preferences in at least 10 characters.',
  }),
  userGoals: z.string().min(10, {
    message: 'Please describe your goals in at least 10 characters.',
  }),
});

export function RecommendationForm() {
  const [recommendations, setRecommendations] = useState<PersonalizedResourceRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userProgress: '',
      learningPreferences: '',
      userGoals: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const result = await personalizedResourceRecommendation(values);
      setRecommendations(result);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to get recommendations. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Your Input</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="userProgress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Current Progress</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'Completed the first 3 weeks of the foundation course, struggling with financial concepts.'"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Describe where you are in the courses and any areas you find challenging.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="learningPreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Learning Preferences</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I prefer hands-on challenges and audio lessons over reading long texts.'"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      How do you learn best? (e.g., audio, video, reading, hands-on)
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="userGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Goals</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I want to improve my public speaking and start a side business within 6 months.'"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      What do you hope to achieve with this program?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get Recommendations
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {isLoading && (
        <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">Our AI Coach is crafting your personalized path...</p>
            </div>
        </div>
      )}

      {recommendations && (
        <div className="space-y-8">
          <h2 className="font-headline text-2xl font-bold tracking-tight">Your Personalized Path</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Book className="h-5 w-5 text-primary" />
                  Recommended Lessons
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                  {recommendations.recommendedLessons.map((item, i) => (
                    <li key={`lesson-${i}`}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  Recommended Challenges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                  {recommendations.recommendedChallenges.map((item, i) => (
                    <li key={`challenge-${i}`}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Recommended Resources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                  {recommendations.recommendedResources.map((item, i) => (
                    <li key={`resource-${i}`}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </>
  );
}
