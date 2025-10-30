import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import Link from 'next/link';
import { Check } from 'lucide-react';

const subscriptionTiers = [
  {
    name: 'Monthly',
    price: '$29',
    period: '/month',
    features: [
      'Full access to all courses',
      'Weekly community challenges',
      'Personalized AI recommendations',
      'Cancel anytime',
    ],
    cta: 'Choose Monthly',
  },
  {
    name: 'Yearly',
    price: '$299',
    period: '/year',
    features: [
      'Full access to all courses',
      'Weekly community challenges',
      'Personalized AI recommendations',
      'Save over 15% with yearly plan',
      'Priority support',
    ],
    cta: 'Choose Yearly',
    popular: true,
  },
];


export default function SignUpPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="flex flex-col items-center gap-8">
        <div className="text-center">
            <div className="mb-4 flex justify-center">
              <Logo />
            </div>
            <h1 className="font-headline text-4xl font-bold text-primary">Join the Academy</h1>
            <p className="mt-2 text-lg text-muted-foreground">Start your journey of transformation today.</p>
        </div>
        
        <div className="grid w-full max-w-4xl gap-8 md:grid-cols-2">
          {subscriptionTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.popular ? 'border-primary shadow-lg shadow-primary/20' : ''}`}>
              <CardHeader>
                <CardTitle className="font-headline text-3xl">{tier.name}</CardTitle>
                <CardDescription>
                    <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                    <span className="text-muted-foreground">{tier.period}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between space-y-6">
                <ul className="space-y-3">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full" variant={tier.popular ? 'default' : 'outline'}>{tier.cta}</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/" className="font-medium text-primary hover:underline">
            Sign In
          </Link>
        </p>

      </div>
    </main>
  );
}
