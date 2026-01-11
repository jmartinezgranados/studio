import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Blockquote } from 'lucide-react';

type Testimonial = {
  quote: string;
  author: string;
  title: string;
  companyLogoId: string;
};

const testimonials: Testimonial[] = [
  {
    quote: 'Summit Cloud\'s infrastructure has been a game-changer for our platform. Their reliability and performance are second to none, allowing us to scale seamlessly during peak demand.',
    author: 'Jane Doe',
    title: 'CTO, Innovate Inc.',
    companyLogoId: 'logo-innovate',
  },
  {
    quote: 'The transition to Summit Cloud was incredibly smooth. Their expert support and robust security features gave us the confidence to migrate our most critical workloads.',
    author: 'John Smith',
    title: 'Head of Engineering, QuantumLeap Corp',
    companyLogoId: 'logo-quantum',
  },
  {
    quote: 'We chose Summit Cloud for their forward-thinking serverless solutions, which drastically reduced our operational costs and accelerated our development cycles. Highly recommended!',
    author: 'Emily White',
    title: 'CEO, Pioneer Solutions',
    companyLogoId: 'logo-pioneer',
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="w-full bg-background py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Trusted by Industry Leaders
          </h2>
          <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
            See how enterprises are leveraging Summit Cloud to innovate and grow.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => {
            const logo = PlaceHolderImages.find((img) => img.id === testimonial.companyLogoId);
            return (
              <Card key={testimonial.author} className="flex flex-col justify-between">
                <CardContent className="p-6">
                  <Blockquote className="mb-4 h-8 w-8 text-primary" />
                  <p className="text-lg italic text-foreground">"{testimonial.quote}"</p>
                </CardContent>
                <div className="flex items-center justify-between border-t bg-muted/50 px-6 py-4">
                  <div className="flex items-center gap-4">
                     <Avatar>
                      <AvatarImage src={`https://i.pravatar.cc/40?u=${testimonial.author}`} alt={testimonial.author} />
                      <AvatarFallback>{testimonial.author.substring(0,2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                    </div>
                  </div>
                  {logo && (
                    <Image
                      src={logo.imageUrl}
                      alt={logo.description}
                      width={100}
                      height={30}
                      className="object-contain"
                      data-ai-hint={logo.imageHint}
                    />
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
