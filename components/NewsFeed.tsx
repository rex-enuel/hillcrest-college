'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  created_at: string;
}

export function NewsFeed() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      // Guard: if supabase client is null (missing env vars), exit cleanly
      if (!supabase) {
        setNews([]);
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('news')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error) setNews(data ?? []);
      } catch {
        setNews([]);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading) return (
    <div className="text-center py-8" role="status" aria-live="polite">
      <div className="inline-flex items-center gap-2 text-primary">
        <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <span>Loading news...</span>
      </div>
    </div>
  );

  return (
    <div className="news-feed" role="feed" aria-label="Latest news">
      {news.length === 0 ? (
        <div className="news-item text-center py-12">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="mt-4 text-lg text-gray-600">No news announcements posted yet</p>
          <p className="mt-1 text-gray-500">Check back soon for updates.</p>
        </div>
      ) : (
        news.map((item, index) => (
          <article
            key={item.id}
            className="news-item animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <header className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <h2 className="news-title flex-1 min-w-0">{item.title}</h2>
              <time className="news-date whitespace-nowrap flex-shrink-0" dateTime={item.created_at}>
                {new Date(item.created_at).toLocaleDateString('en-NG', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
            </header>
            <div className="news-content">{item.content}</div>
          </article>
        ))
      )}
    </div>
  );
}