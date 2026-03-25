import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PropertyGrid } from "@/components/property/property-grid";
import { getAllProperties } from "@/lib/data/mock-db";

export default function HomePage() {
  const featuredProperties = getAllProperties().slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center bg-gradient-to-r from-rose-500 to-pink-600">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Find Your Perfect Stay
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Discover unique homes and experiences around the Philippines. From beachfront villas to city condos.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-3xl mx-auto bg-white rounded-full p-2 flex items-center shadow-xl">
            <div className="flex-1 px-4 border-r">
              <div className="text-xs font-bold text-gray-800">Where</div>
              <Input 
                placeholder="Search destinations" 
                className="border-0 p-0 h-8 focus-visible:ring-0 text-gray-900 placeholder:text-gray-400"
              />
            </div>
            <div className="flex-1 px-4 border-r hidden sm:block">
              <div className="text-xs font-bold text-gray-800">Check in</div>
              <Input 
                placeholder="Add dates" 
                className="border-0 p-0 h-8 focus-visible:ring-0 text-gray-900 placeholder:text-gray-400"
              />
            </div>
            <div className="flex-1 px-4 border-r hidden md:block">
              <div className="text-xs font-bold text-gray-800">Check out</div>
              <Input 
                placeholder="Add dates" 
                className="border-0 p-0 h-8 focus-visible:ring-0 text-gray-900 placeholder:text-gray-400"
              />
            </div>
            <div className="px-4 hidden lg:block">
              <div className="text-xs font-bold text-gray-800">Who</div>
              <Input 
                placeholder="Add guests" 
                className="border-0 p-0 h-8 focus-visible:ring-0 text-gray-900 placeholder:text-gray-400"
              />
            </div>
            <Button size="lg" className="rounded-full px-6" asChild>
              <Link href="/properties">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">Featured Properties</h2>
          <Button variant="outline" asChild>
            <Link href="/properties">View all</Link>
          </Button>
        </div>
        <PropertyGrid properties={featuredProperties} />
      </section>

      {/* Features Section */}
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Verified Properties</h3>
              <p className="text-muted-foreground">All our listings are verified for quality and safety standards.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
              <p className="text-muted-foreground">Multiple payment options with industry-leading security.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-muted-foreground">Our team is always available to help with your booking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-primary rounded-2xl p-8 md:p-16 text-center text-primary-foreground">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">List Your Property</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Earn extra income by hosting guests from around the world. Join thousands of hosts in the Philippines.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/register">Become a Host</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
