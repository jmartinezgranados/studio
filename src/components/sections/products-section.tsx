import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Server, Ship, FunctionSquare, Globe, HardDrive, Database } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';

type Product = {
  name: string;
  description: string;
  price: string;
  icon: LucideIcon;
};

const products: Product[] = [
  {
    name: 'Elastic Compute',
    description: 'Scalable virtual servers that provide flexible and reliable computing power for any workload.',
    price: 'Starting at $25/mo',
    icon: Server,
  },
  {
    name: 'Managed Kubernetes',
    description: 'Deploy, manage, and scale containerized applications using Kubernetes without the operational overhead.',
    price: 'Starting at $99/mo',
    icon: Ship,
  },
  {
    name: 'Serverless Functions',
    description: 'Run your code in response to events without provisioning or managing any servers.',
    price: 'Pay-per-execution',
    icon: FunctionSquare,
  },
  {
    name: 'Global CDN',
    description: 'Deliver content to your users with low latency and high data transfer speeds from a global network.',
    price: 'Usage-based',
    icon: Globe,
  },
  {
    name: 'Object Storage',
    description: 'A highly durable and available storage solution for your data, backups, and archives.',
    price: 'Starting at $5/TB/mo',
    icon: HardDrive,
  },
  {
    name: 'Managed Databases',
    description: 'Focus on your application logic with fully managed, high-performance SQL and NoSQL databases.',
    price: 'Starting at $15/mo',
    icon: Database,
  },
];

const ProductsSection = () => {
  return (
    <section id="products" className="w-full bg-card py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Our Top Products
          </h2>
          <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
            A suite of powerful, integrated cloud services designed for enterprise-grade performance and reliability.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.name} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <product.icon className="h-6 w-6 text-primary" />
                </div>
                <div className='flex-1'>
                  <CardTitle>{product.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription>{product.description}</CardDescription>
              </CardContent>
              <CardFooter className="flex-col items-start gap-4">
                <div className="text-lg font-semibold">{product.price}</div>
                 <Button asChild variant="outline" className="w-full">
                  <Link href="#consultation">Learn More</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
