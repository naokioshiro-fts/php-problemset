import Link from 'next/link';
import { categories } from '@/lib/problems';

const iconMap: Record<string, string> = {
  'variables-operators-control': '⚙️',
  'functions-arrays-strings':    '🔧',
  'oop-class-design':            '🏗️',
  'db-security':                 '🔒',
  'advanced-design-patterns':    '🎯',
};

const gradientMap: Record<string, string> = {
  'variables-operators-control': 'from-blue-500 to-blue-600',
  'functions-arrays-strings':    'from-emerald-500 to-emerald-600',
  'oop-class-design':            'from-purple-500 to-purple-600',
  'db-security':                 'from-rose-500 to-rose-600',
  'advanced-design-patterns':    'from-orange-500 to-orange-600',
};

const borderHoverMap: Record<string, string> = {
  'variables-operators-control': 'border-blue-200 hover:border-blue-400',
  'functions-arrays-strings':    'border-emerald-200 hover:border-emerald-400',
  'oop-class-design':            'border-purple-200 hover:border-purple-400',
  'db-security':                 'border-rose-200 hover:border-rose-400',
  'advanced-design-patterns':    'border-orange-200 hover:border-orange-400',
};

export default function HomePage() {
  const total = categories.reduce((sum, c) => sum + c.problems.length, 0);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 print:hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold text-xl">
            P
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-none">PHP問題集</h1>
            <p className="text-xs text-gray-500 mt-0.5">実践コーディング {total}問</p>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 text-white print:hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">PHP 実践問題集</h2>
          <p className="text-indigo-200 text-lg mb-6 max-w-xl">
            5つのカテゴリにわたる全{total}問のコーディング演習。
            参考回答の確認と PDF 印刷に対応しています。
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              `${categories.length} カテゴリ`,
              `全 ${total} 問`,
              '参考回答つき',
              'PDF印刷対応',
            ].map(label => (
              <span key={label} className="bg-white/15 backdrop-blur rounded-lg px-4 py-2 text-sm font-medium">
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main */}
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-10 w-full">
        <h2 className="text-xl font-bold text-gray-900 mb-6">カテゴリ一覧</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, idx) => (
            <Link
              key={cat.id}
              href={`/${cat.id}`}
              className={`group relative flex flex-col bg-white rounded-2xl border-2
                         ${borderHoverMap[cat.id]}
                         shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden`}
            >
              <div className={`h-1.5 bg-gradient-to-r ${gradientMap[cat.id]}`} />
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl">{iconMap[cat.id]}</span>
                  <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
                    Vol.{idx + 1}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-base leading-snug mb-2">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed flex-1">
                  {cat.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-gray-400">{cat.problems.length} 問</span>
                  <span className="text-xs font-medium text-indigo-600 group-hover:translate-x-1
                                   transition-transform inline-flex items-center gap-1">
                    問題を見る
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Usage tips */}
        <div className="mt-10 bg-blue-50 border border-blue-100 rounded-2xl p-6">
          <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            使い方
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>① カテゴリを選択して問題一覧を表示</li>
            <li>② 各問題のエディタにPHPコードを記述（Tabキーでインデント挿入）</li>
            <li>③「参考回答を見る」で模範解答を確認</li>
            <li>④「印刷/PDF」ボタンで問題のみ・回答つきを選択して印刷</li>
          </ul>
        </div>
      </main>

      <footer className="border-t border-gray-200 bg-white py-6 print:hidden">
        <div className="max-w-5xl mx-auto px-4 text-center text-xs text-gray-400">
          PHP問題集 — 全{total}問 · {categories.length}カテゴリ
        </div>
      </footer>
    </div>
  );
}
