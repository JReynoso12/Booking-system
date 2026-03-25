import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold mb-4">About</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">How it works</Link></li>
              <li><Link href="#" className="hover:text-foreground">Newsroom</Link></li>
              <li><Link href="#" className="hover:text-foreground">Careers</Link></li>
              <li><Link href="#" className="hover:text-foreground">Investors</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Community</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">Accessibility</Link></li>
              <li><Link href="#" className="hover:text-foreground">Disaster relief</Link></li>
              <li><Link href="#" className="hover:text-foreground">Combat discrimination</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Hosting</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/host/properties/new" className="hover:text-foreground">List your property</Link></li>
              <li><Link href="#" className="hover:text-foreground">Hosting resources</Link></li>
              <li><Link href="#" className="hover:text-foreground">Community forum</Link></li>
              <li><Link href="#" className="hover:text-foreground">Host responsibly</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">Help Center</Link></li>
              <li><Link href="#" className="hover:text-foreground">Safety information</Link></li>
              <li><Link href="#" className="hover:text-foreground">Cancellation options</Link></li>
              <li><Link href="#" className="hover:text-foreground">Report concern</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Booking System. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground">Privacy</Link>
            <Link href="#" className="hover:text-foreground">Terms</Link>
            <Link href="#" className="hover:text-foreground">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
