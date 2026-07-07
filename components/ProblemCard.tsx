'use client';

import { useState, useRef, useCallback } from 'react';
import { Problem } from '@/lib/types';

interface Props {
  problem: Problem;
  categoryIndex: number;
}

const difficultyLabel: Record<Problem['difficulty'], { label: string; color: string }> = {
  easy:   { label: '初級', color: 'bg-green-100 text-green-800' },
  medium: { label: '中級', color: 'bg-yellow-100 text-yellow-800' },
  hard:   { label: '上級', color: 'bg-red-100 text-red-800'   },
};

export default function ProblemCard({ problem, categoryIndex }: Props) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [code, setCode] = useState('<?php\n\n');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const diff = difficultyLabel[problem.difficulty];

  const handleTab = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end   = el.selectionEnd;
      const next  = code.substring(0, start) + '    ' + code.substring(end);
      setCode(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 4;
      });
    }
  }, [code]);

  return (
    <div className="problem-card bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-100 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-sm font-bold text-gray-600">
            {categoryIndex}-{problem.id}
          </span>
          <h3 className="font-semibold text-gray-900 text-base leading-snug">{problem.title}</h3>
        </div>
        <span className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${diff.color}`}>
          {diff.label}
        </span>
      </div>

      {/* Description */}
      <div className="px-5 py-4">
        <div className="problem-description text-sm text-gray-700 whitespace-pre-line leading-relaxed bg-gray-50 rounded-lg p-4 border border-gray-100">
          {problem.description}
        </div>

        {problem.hints.length > 0 && (
          <div className="mt-3">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">ヒント</p>
            <ul className="space-y-1">
              {problem.hints.map((hint, i) => (
                <li key={i} className="text-xs text-gray-600 flex gap-2">
                  <span className="text-blue-400 mt-0.5">›</span>
                  <span>{hint}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Code Editor */}
      <div className="px-5 pb-2">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">コードを入力</p>
        <div className="code-editor relative">
          <textarea
            ref={textareaRef}
            value={code}
            onChange={e => setCode(e.target.value)}
            onKeyDown={handleTab}
            rows={10}
            spellCheck={false}
            className="w-full font-mono text-sm bg-gray-900 text-gray-100 rounded-lg p-4 resize-y
                       border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500
                       leading-relaxed print:hidden"
            placeholder="<?php&#10;&#10;// ここにコードを書いてください"
          />
          {/* Print view of code */}
          <pre className="hidden print:block font-mono text-xs bg-gray-50 border border-gray-200 rounded p-3 whitespace-pre-wrap">
            {code || '// コードが未入力です'}
          </pre>
        </div>
      </div>

      {/* Answer Toggle */}
      <div className="px-5 pb-5 pt-3">
        <button
          onClick={() => setShowAnswer(v => !v)}
          className="answer-toggle-btn inline-flex items-center gap-2 text-sm font-medium
                     text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
        >
          <svg
            className={`w-4 h-4 transition-transform ${showAnswer ? 'rotate-90' : ''}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          {showAnswer ? '参考回答を隠す' : '参考回答を見る'}
        </button>

        {showAnswer && (
          <div className="reference-answer mt-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-green-700 uppercase tracking-wide">参考回答</span>
              <div className="h-px flex-1 bg-green-100" />
            </div>
            <pre className="font-mono text-xs bg-gray-900 text-green-300 rounded-lg p-4 overflow-x-auto
                            border border-gray-700 leading-relaxed whitespace-pre-wrap">
              {problem.referenceAnswer}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
