import React, { Suspense } from 'react';
import CoinOverview from '@/components/home/CoinOverview';
import TrendingCoins from '@/components/home/TrendingCoins';
import DailyInsight from '@/components/home/DailyInsight';
import {
  CategoriesFallback,
  CoinOverviewFallback,
  TrendingCoinsFallback,
} from '@/components/home/fallback';
import Categories from '@/components/home/Categories';

const Page = async () => {
  return (
    <main className="main-container">
      {/* Bitcoin Chart (65-70%) + Trending Coins (30-35%) */}
      <div className="chart-trending-grid mb-8">
        <div className="bitcoin-chart-column">
          <Suspense fallback={<CoinOverviewFallback />}>
            <CoinOverview />
          </Suspense>
        </div>
        <div className="trending-coins-column">
          <Suspense fallback={<TrendingCoinsFallback />}>
            <TrendingCoins />
          </Suspense>
        </div>
      </div>

      {/* Top Categories (70%) + Daily Insight (30%) */}
      <section className="categories-insight-grid">
        <div className="categories-column">
          <Suspense fallback={<CategoriesFallback />}>
            <Categories />
          </Suspense>
        </div>
        <div className="insight-column">
          <DailyInsight />
        </div>
      </section>
    </main>
  );
};

export default Page;
