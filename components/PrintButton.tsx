'use client';

import { useState } from 'react';

interface Props {
  categoryName: string;
}

export default function PrintButton({ categoryName }: Props) {
  const [showMenu, setShowMenu] = useState(false);

  const printWithAnswers = () => {
    document.body.classList.add('print-with-answers');
    window.print();
    document.body.classList.remove('print-with-answers');
    setShowMenu(false);
  };

  const printWithoutAnswers = () => {
    document.body.classList.remove('print-with-answers');
    window.print();
    setShowMenu(false);
  };

  return (
    <div className="relative print:hidden">
      <button
        onClick={() => setShowMenu(v => !v)}
        className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300
                   text-gray-700 text-sm font-medium rounded-lg shadow-sm
                   hover:bg-gray-50 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
        </svg>
        印刷 / PDF
      </button>

      {showMenu && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowMenu(false)}
          />
          <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-gray-100">
              <p className="text-xs text-gray-500 font-medium">印刷オプション</p>
            </div>
            <button
              onClick={printWithoutAnswers}
              className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-3"
            >
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <div>
                <p className="font-medium">問題のみ印刷</p>
                <p className="text-xs text-gray-400 mt-0.5">回答欄は空白</p>
              </div>
            </button>
            <button
              onClick={printWithAnswers}
              className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-3"
            >
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              <div>
                <p className="font-medium">参考回答つきで印刷</p>
                <p className="text-xs text-gray-400 mt-0.5">すべての回答を表示</p>
              </div>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
