import { notFound } from 'next/navigation';
import Link from 'next/link';
import { categories, getCategoryById } from '@/lib/problems';
import ProblemCard from '@/components/ProblemCard';
import PrintButton from '@/components/PrintButton';

export function generateStaticParams() {
  return categories.map(c => ({ categoryId: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ categoryId: string }> }) {
  const { categoryId } = await params;
  const cat = getCategoryById(categoryId);
  return {
    title: cat ? `${cat.name} | PHP問題集` : 'PHP問題集',
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const { categoryId } = await params;
  const category = getCategoryById(categoryId);
  if (!category) notFound();

  const currentIndex = categories.findIndex(c => c.id === categoryId);
  const prev = categories[currentIndex - 1];
  const next = categories[currentIndex + 1];

  const diffCounts = category.problems.reduce(
    (acc, p) => { acc[p.difficulty] = (acc[p.difficulty] ?? 0) + 1; return acc; },
    {} as Record<string, number>
  );

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 print:hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="text-gray-400 hover:text-gray-600 transition-colors shrink-0"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div className="min-w-0">
              <p className="text-xs text-gray-400 leading-none mb-0.5">PHP問題集</p>
              <h1 className="text-base font-bold text-gray-900 truncate">{category.name}</h1>
            </div>
          </div>
          <PrintButton categoryName={category.name} />
        </div>
      </header>

      {/* Category banner */}
      <div className={`${category.headerBg} text-white print:hidden`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-2xl font-bold mb-1">{category.name}</h2>
              <p className="text-white/80 text-sm">{category.description}</p>
            </div>
            <div className="flex gap-3 text-sm">
              <div className="bg-white/15 rounded-lg px-3 py-1.5">
                <span className="font-bold">{category.problems.length}</span> 問
              </div>
              {diffCounts.easy   && <div className="bg-white/15 rounded-lg px-3 py-1.5">初級 {diffCounts.easy}問</div>}
              {diffCounts.medium && <div className="bg-white/15 rounded-lg px-3 py-1.5">中級 {diffCounts.medium}問</div>}
              {diffCounts.hard   && <div className="bg-white/15 rounded-lg px-3 py-1.5">上級 {diffCounts.hard}問</div>}
            </div>
          </div>
        </div>
      </div>

      {/* Print header (hidden on screen) */}
      <div className="hidden print:block px-8 pt-8 pb-4 border-b border-gray-300">
        <h1 className="text-2xl font-bold text-gray-900">PHP問題集 — {category.name}</h1>
        <p className="text-sm text-gray-500 mt-1">全{category.problems.length}問</p>
      </div>

      {/* Problems */}
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-8 w-full">
        <div className="space-y-6">
          {category.problems.map(problem => (
            <ProblemCard
              key={problem.id}
              problem={problem}
              categoryIndex={categories.indexOf(category) + 1}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-10 flex items-center justify-between gap-4 print:hidden">
          {prev ? (
            <Link
              href={`/${prev.id}`}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200
                         rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {prev.name}
            </Link>
          ) : (
            <Link
              href="/"
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200
                         rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              トップへ
            </Link>
          )}

          {next && (
            <Link
              href={`/${next.id}`}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200
                         rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors shadow-sm"
            >
              {next.name}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
