import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import SpeciesCard from '../components/SpeciesCard';
import { Search, SlidersHorizontal, TreePine } from 'lucide-react';

interface ListPageProps {
  type: 'plant' | 'animal';
}

export default function ListPage({ type }: ListPageProps) {
  const { species } = useData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = species.filter(s => {
    if (s.type !== type) return false;
    if (search && !s.name.includes(search) && !s.latinName.toLowerCase().includes(search.toLowerCase()) && !s.description.includes(search)) return false;
    if (category !== 'all' && s.category !== category) return false;
    if (statusFilter !== 'all' && s.status !== statusFilter) return false;
    return true;
  });

  const categories = ['all', ...new Set(species.filter(s => s.type === type).map(s => s.category))];
  const typeLabel = type === 'plant' ? '植物' : '动物';
  const typeColor = type === 'plant' ? 'forest' : 'sky';

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${
          type === 'plant'
            ? 'from-forest-600 via-forest-700 to-forest-900'
            : 'from-sky-500 via-blue-600 to-indigo-800'
        }`} />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: type === 'plant'
              ? 'url("https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=1920&q=80")'
              : 'url("https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=1920&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
              <TreePine className="w-6 h-6 text-white" />
            </div>
            <h1 className="font-serif text-4xl font-bold text-white">
              {typeLabel}图鉴
            </h1>
          </div>
          <p className="text-white/80 text-lg max-w-xl">
            {type === 'plant'
              ? '校园内的花草树木，从古木名树到小草野花，记录每一种绿色生命。'
              : '校园内的飞鸟走兽，从常见物种到珍稀保护动物，记录每一种灵动生命。'}
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10 mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col sm:flex-row gap-3 border border-stone-100">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder={`搜索${typeLabel}名称、特征...`}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-500 transition-all"
            />
          </div>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-500 appearance-none cursor-pointer min-w-[120px]"
          >
            <option value="all">全部分类</option>
            {categories.filter(c => c !== 'all').map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-500 appearance-none cursor-pointer min-w-[120px]"
          >
            <option value="all">全部状态</option>
            <option value="common">常见</option>
            <option value="rare">稀有</option>
            <option value="protected">保护</option>
          </select>
        </div>
      </section>

      {/* Results */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-stone-500">
            共找到 <span className="font-semibold text-stone-700">{filtered.length}</span> 种{typeLabel}
          </p>
        </div>
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(s => (
              <SpeciesCard key={s.id} species={s} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-stone-400" />
            </div>
            <h3 className="font-serif text-xl font-bold text-stone-600 mb-2">未找到匹配结果</h3>
            <p className="text-stone-400">请尝试其他搜索条件</p>
          </div>
        )}
      </section>
    </div>
  );
}
