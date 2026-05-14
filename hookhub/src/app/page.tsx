import HookCard from '@/components/HookCard';
import { Hook } from '@/types/hook';
import hooksData from '@/data/hooks.json';

export default function Home() {
  const hooks: Hook[] = hooksData.hooks as Hook[];
  const featuredHooks = hooks.filter(hook => hook.featured);
  const regularHooks = hooks.filter(hook => !hook.featured);

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      {/* Nav */}
      <header style={{ borderBottom: '1px solid var(--border)', background: 'var(--background)' }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="28" height="28" rx="6" fill="#d97757"/>
              <path d="M9 19L14 9L19 19M11.5 15H16.5" stroke="#faf9f5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-lg font-semibold tracking-tight" style={{ color: 'var(--foreground)' }}>
              HookHub
            </span>
          </div>
          <nav className="hidden sm:flex items-center gap-8">
            <a href="#" className="text-sm font-medium transition-colors" style={{ color: 'var(--muted)' }}>
              Docs
            </a>
            <a href="#" className="text-sm font-medium transition-colors" style={{ color: 'var(--muted)' }}>
              Community
            </a>
            <a
              href="#"
              className="text-sm font-medium px-4 py-2 rounded-full transition-colors"
              style={{ background: 'var(--foreground)', color: 'var(--background)' }}
            >
              Submit Hook
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <div
          className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full mb-8"
          style={{ background: 'var(--cream)', color: 'var(--coral)', border: '1px solid var(--border)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--coral)' }}></span>
          Community-driven · Open source
        </div>
        <h1
          className="text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-tight"
          style={{ color: 'var(--foreground)' }}
        >
          Claude Code Hooks
        </h1>
        <p
          className="text-xl max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'var(--muted)' }}
        >
          Discover, share, and install hooks that supercharge your Claude Code workflows.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <button
            className="px-6 py-3 rounded-full text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: 'var(--coral)', color: '#fff' }}
          >
            Browse Hooks
          </button>
          <button
            className="px-6 py-3 rounded-full text-sm font-semibold transition-all"
            style={{ border: '1px solid var(--border)', color: 'var(--foreground)', background: 'transparent' }}
          >
            Submit your hook
          </button>
        </div>

        {/* Search */}
        <div className="mt-12 max-w-lg mx-auto relative">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4"
            style={{ color: 'var(--muted)' }}
            fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="search"
            placeholder="Search hooks by name, category, or language..."
            className="w-full pl-11 pr-4 py-3 text-sm rounded-xl outline-none transition-all"
            style={{
              background: '#fff',
              border: '1px solid var(--border)',
              color: 'var(--foreground)',
            }}
          />
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6 pb-20">
        {/* Stats strip */}
        <div
          className="flex flex-wrap justify-center gap-8 py-6 mb-14 rounded-2xl text-center"
          style={{ background: 'var(--cream)', border: '1px solid var(--border)' }}
        >
          {[
            { label: 'Total Hooks', value: String(hooks.length) },
            { label: 'Featured', value: String(featuredHooks.length) },
            { label: 'Contributors', value: String(new Set(hooks.map(h => h.author)).size) },
          ].map(({ label, value }) => (
            <div key={label}>
              <div className="text-2xl font-bold" style={{ color: 'var(--foreground)' }}>{value}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{label}</div>
            </div>
          ))}
        </div>

        {featuredHooks.length > 0 && (
          <section className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>Featured Hooks</h2>
              <span
                className="text-xs font-medium px-2.5 py-1 rounded-full"
                style={{ background: 'var(--cream)', color: 'var(--coral)', border: '1px solid var(--border)' }}
              >
                {featuredHooks.length}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {featuredHooks.map((hook) => (
                <HookCard key={hook.id} hook={hook} />
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>All Hooks</h2>
            <span
              className="text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ background: 'var(--cream)', color: 'var(--muted)', border: '1px solid var(--border)' }}
            >
              {regularHooks.length}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {regularHooks.map((hook) => (
              <HookCard key={hook.id} hook={hook} />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)' }}>
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="6" fill="#d97757"/>
              <path d="M9 19L14 9L19 19M11.5 15H16.5" stroke="#faf9f5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-sm font-medium" style={{ color: 'var(--muted)' }}>HookHub</span>
          </div>
          <p className="text-xs" style={{ color: 'var(--muted)' }}>
            Built for the Claude Code community
          </p>
        </div>
      </footer>
    </div>
  );
}
