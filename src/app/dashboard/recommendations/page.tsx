import { RecommendationForm } from './recommendation-form';

export default function RecommendationsPage() {
  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Personalized AI Coach
          </h1>
          <p className="text-muted-foreground">
            Tell us about your progress and goals to receive tailored recommendations.
          </p>
        </div>
      </div>
      <RecommendationForm />
    </div>
  );
}
