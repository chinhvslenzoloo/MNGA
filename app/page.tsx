import Nav from "@/components/Nav";
import SeriesCard from "@/components/SeriesCard";
import ContinueReading from "@/components/ContinueReading";
import PopularRanking from "@/components/PopularRanking";
import { mockSeries } from "@/lib/data";
import Link from "next/link";

export default function Home() {
  const featured = mockSeries.slice(0, 4);

  return (
    <main>
      <Nav />
      
      <div className="container">
        <ContinueReading />

        <header className="mb-12 border-b-2 border-foreground pb-8">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-6xl font-bold mb-0">LATEST</h1>
              <p className="text-sm font-bold tracking-[0.2em]">UPDATED SERIES ON ANTIGRAVITY</p>
            </div>
            <Link href="/browse" className="text-xs font-bold hover:text-red border-b-2 border-transparent hover:border-red pb-1">
              VIEW FULL CATALOGUE →
            </Link>
          </div>
        </header>

        <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '32px' }}>
          {featured.map(series => (
            <SeriesCard key={series.id} series={series} />
          ))}
        </section>

        <PopularRanking />

        <section className="mt-24 border-t-2 border-foreground pt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="border-all p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-4xl mb-4">JOIN THE<br/><span className="text-red">VANGUARD</span></h2>
              <p className="max-w-md text-sm leading-relaxed mb-8">
                Create an account to track your progress, save your favorite series, 
                and receive notifications for new chapter releases.
              </p>
            </div>
            <Link href="/auth" className="btn btn-primary self-start">GET STARTED</Link>
          </div>

          <div className="border-all p-8 bg-black text-white flex flex-col justify-between">
            <div>
              <h2 className="text-4xl mb-4">SWISS<br/>PRECISION</h2>
              <p className="max-w-md text-sm leading-relaxed mb-8 opacity-80">
                A reading experience focused on what matters: the art. 
                Our platform is designed for clarity, speed, and focus.
              </p>
            </div>
            <Link href="/browse" className="btn border-white self-start hover:bg-white hover:text-black">BROWSE MANGA</Link>
          </div>
        </section>
      </div>

      <footer className="mt-32 border-t p-12 bg-[#0a0a0a] text-white">
        <div className="container p-0 flex flex-col md:flex-row justify-between gap-12">
          <div>
            <span className="text-3xl font-bold block mb-2">ANTIGRAVITY</span>
            <p className="text-[10px] tracking-widest opacity-50 uppercase">The ultimate manga reading platform</p>
          </div>
          
          <div className="flex gap-16">
            <div className="flex flex-col gap-4">
              <span className="text-xs font-bold text-red uppercase">Navigation</span>
              <Link href="/" className="text-xs hover:underline">HOME</Link>
              <Link href="/browse" className="text-xs hover:underline">BROWSE</Link>
              <Link href="/auth" className="text-xs hover:underline">SIGN IN</Link>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-xs font-bold text-red uppercase">Legal</span>
              <Link href="#" className="text-xs hover:underline">TERMS</Link>
              <Link href="#" className="text-xs hover:underline">PRIVACY</Link>
              <Link href="#" className="text-xs hover:underline">DMCA</Link>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-xs font-bold text-red uppercase">Connect</span>
              <a href="#" className="text-xs hover:underline">DISCORD</a>
              <a href="#" className="text-xs hover:underline">TWITTER</a>
              <a href="#" className="text-xs hover:underline">GITHUB</a>
            </div>
          </div>
        </div>
        <div className="container p-0 mt-24 pt-8 border-t border-white/10 flex justify-between items-center opacity-30">
          <span className="text-[10px] font-bold">© 2026 ANTIGRAVITY</span>
          <span className="text-[10px] font-bold">BUILT BY AGENTS</span>
        </div>
      </footer>
    </main>
  );
}
