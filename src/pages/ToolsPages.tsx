import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { CALCULATORS, TOOL_CATEGORIES, getCategoryById } from '../data/catalog';
import { Breadcrumbs } from '../components/Shell';
import { ToolIcon } from '../components/Charts';
import type { CalculatorCategoryId } from '../lib/types';

export function ToolsDirectoryPage() {
  const { search } = useRouter();
  const initialQuery = new URLSearchParams(search).get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [selectedCat, setSelectedCat] = useState<CalculatorCategoryId | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CALCULATORS.filter((c) => {
      if (selectedCat !== 'all' && c.category !== selectedCat) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.audience.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCat]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Tools', path: '/tools/' }]} />

      <div className="mb-8 max-w-2xl space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          All 12 service-business calculators
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Filter by decision category or search by keyword. Every tool runs locally in your browser with USD, GBP, CAD, and AUD currency support.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="mb-8 space-y-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter calculators..."
            aria-label="Filter calculators"
            className="calc-input pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
              selectedCat === 'all'
                ? 'bg-[#0f172a] dark:bg-blue-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            All ({CALCULATORS.length})
          </button>
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                selectedCat === cat.id
                  ? 'bg-[#0f172a] dark:bg-blue-600 text-white'
                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {cat.shortTitle}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="surface-muted p-10 text-center space-y-3">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">No calculators matched "{query}".</p>
          <button type="button" onClick={() => { setQuery(''); setSelectedCat('all'); }} className="btn-secondary text-xs">
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((calc) => {
            const cat = getCategoryById(calc.category);
            return (
              <Link
                key={calc.id}
                to={calc.path}
                className="group surface-card p-6 flex flex-col gap-3 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>{cat?.title}</span>
                  <ToolIcon iconKey={calc.iconKey} className="h-4 w-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                </div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400">
                  {calc.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                  {calc.summary}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-500">Audience: {calc.audience}</p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ToolCategoryPage({ categoryId }: { categoryId: CalculatorCategoryId }) {
  const category = getCategoryById(categoryId)!;
  const tools = CALCULATORS.filter((c) => c.category === categoryId);
  const otherCategories = TOOL_CATEGORIES.filter((c) => c.id !== categoryId);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', path: '/' },
          { label: 'Tools', path: '/tools/' },
          { label: category.shortTitle, path: category.path },
        ]}
      />

      <div className="mb-10 max-w-2xl space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-medium text-blue-700 dark:text-blue-400">Category Hub · {tools.length} tool{tools.length === 1 ? '' : 's'}</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {category.title}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">{category.intro}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">Best suited for: {category.bestFor}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {tools.map((calc) => (
          <Link
            key={calc.id}
            to={calc.path}
            className="group surface-card p-6 flex flex-col gap-3 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                <ToolIcon iconKey={calc.iconKey} className="h-4 w-4" />
              </span>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400">
                {calc.title}
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{calc.summary}</p>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 mt-auto pt-2">
              Open calculator <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-14 border-t border-slate-200 dark:border-slate-800 pt-8">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Explore other categories</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {otherCategories.map((c) => (
            <Link key={c.id} to={c.path} className="surface-card p-4 text-sm font-medium text-slate-800 dark:text-slate-200 hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
              {c.shortTitle}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
