'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getCustomSolution, type CustomSolutionOutput } from '@/ai/flows/ai-powered-consultation';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2, Lightbulb } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

const formSchema = z.object({
  businessNeeds: z.string().min(50, {
    message: 'Please describe your business needs in at least 50 characters to get a tailored solution.',
  }),
});

const productOfferings = `
- Elastic Compute: Scalable virtual servers for any workload.
- Managed Kubernetes: Deploy and manage containerized applications with ease.
- Serverless Functions: Run code without provisioning or managing servers.
- Global CDN: Deliver content faster to your users worldwide.
- Object Storage: Store and retrieve any amount of data, at any time.
- Managed Databases: Reliable, high-performance databases for your applications.
`;

const ConsultationSection = () => {
  const [result, setResult] = useState<CustomSolutionOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      businessNeeds: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const response = await getCustomSolution({
        businessNeeds: values.businessNeeds,
        productOfferings,
      });
      setResult(response);
    } catch (error) {
      console.error('AI Consultation Error:', error);
      toast({
        variant: 'destructive',
        title: 'An Error Occurred',
        description: 'Failed to generate a custom solution. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="consultation" className="w-full bg-background py-24 sm:py-32">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Need a Custom Solution?
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Describe your business challenges and our AI consultant will architect a tailored solution using Summit
            Cloud products.
          </p>
        </div>

        <Card className="mt-12">
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="businessNeeds"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Describe Your Business Needs</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., 'We are a fintech startup needing a secure, scalable infrastructure to handle high-volume transactions with low latency. We require compliance with PCI DSS and want to leverage serverless for cost efficiency...'"
                          className="min-h-[150px] text-base"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full text-lg"
                  size="lg"
                  style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Generating Solution...
                    </>
                  ) : (
                    <>
                      <Wand2 className="mr-2 h-5 w-5" />
                      Get AI Consultation
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {loading && (
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <Card>
              <CardHeader className="flex flex-row items-center gap-3">
                <Wand2 className="h-6 w-6 text-primary" />
                <CardTitle>Your Custom Solution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-3">
                <Lightbulb className="h-6 w-6 text-primary" />
                <CardTitle>Key Benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-full" />
              </CardContent>
            </Card>
          </div>
        )}

        {result && (
          <div className="mt-12 grid animate-in fade-in-50 duration-500 gap-8 md:grid-cols-2">
            <Card className="shadow-lg">
              <CardHeader className="flex flex-row items-center gap-3">
                 <Wand2 className="h-6 w-6 text-primary" />
                <CardTitle>Your Custom Solution</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-foreground whitespace-pre-wrap">{result.customSolution}</CardDescription>
              </CardContent>
            </Card>
            <Card className="shadow-lg">
              <CardHeader className="flex flex-row items-center gap-3">
                <Lightbulb className="h-6 w-6 text-primary" />
                <CardTitle>Key Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                 <CardDescription className="text-base text-foreground whitespace-pre-wrap">{result.keyBenefits}</CardDescription>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
};

export default ConsultationSection;
