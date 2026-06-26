import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import ImageGallery from '../components/ImageGallery';
import {
  ArrowLeft, MapPin, Calendar, Shield, AlertTriangle, TreePine, Bird,
  BookOpen, Tag, Clock
} from 'lucide-react';

const statusConfig = {
  common: { label: '常见物种', color: 'bg-green-100 text-green-700 border-green-200' },
  rare: { label: '稀有物种', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  protected: { label: '保护物种', color: 'bg-red-100 text-red-700 border-red-200' },
};

export default function Detail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getSpeciesById } = useData();
  const species = id ? getSpeciesById(id) : undefined;

  if (!species) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-4">
          <BookOpen className="w-8 h-8 text-stone-400" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-stone-600 mb-2">物种未找到</h2>
        <p className="text-stone-400 mb-6">该物种信息可能已被删除</p>
        <Link
          to="/"
          className="px-6 py-2.5 bg-forest-600 text-white rounded-xl font-medium hover:bg-forest-700 transition-colors"
        >
          返回首页
        </Link>
      </div>
    );
  }

  const status = statusConfig[species.status];

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src={species.images[0]}
          alt={species.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md text-white rounded-xl hover:bg-white/30 transition-colors border border-white/30"
        >
          <ArrowLeft className="w-4 h-4" />
          返回
        </button>

        <div className="absolute bottom-8 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-3">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${status.color} border`}>
                {species.status === 'protected' && <Shield className="w-3.5 h-3.5" />}
                {species.status === 'rare' && <AlertTriangle className="w-3.5 h-3.5" />}
                {status.label}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-white/20 backdrop-blur-md text-white border border-white/30">
                {species.type === 'plant' ? <TreePine className="w-3.5 h-3.5" /> : <Bird className="w-3.5 h-3.5" />}
                {species.category}
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-2">
              {species.name}
            </h1>
            <p className="text-white/70 text-lg italic">{species.latinName}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
              <h2 className="font-serif text-xl font-bold text-stone-800 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-forest-600" />
                物种简介
              </h2>
              <p className="text-stone-600 leading-relaxed text-[15px]">{species.description}</p>
            </div>

            {/* Characteristics */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
              <h2 className="font-serif text-xl font-bold text-stone-800 mb-4 flex items-center gap-2">
                <Tag className="w-5 h-5 text-forest-600" />
                特征标签
              </h2>
              <div className="flex flex-wrap gap-2">
                {species.characteristics.map((c, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-gradient-to-r from-forest-50 to-emerald-50 text-forest-700 rounded-xl text-sm font-medium border border-forest-100"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Image Gallery */}
            {species.images.length > 1 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
                <h2 className="font-serif text-xl font-bold text-stone-800 mb-4">
                  图片集 ({species.images.length} 张)
                </h2>
                <ImageGallery images={species.images} name={species.name} />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Info Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
              <h3 className="font-serif font-bold text-stone-800 mb-4">详细信息</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-forest-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-forest-600" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-400 mb-0.5">分布地点</div>
                    <div className="text-sm text-stone-700 font-medium">{species.habitat}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-forest-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    {species.type === 'plant' ? (
                      <TreePine className="w-4 h-4 text-forest-600" />
                    ) : (
                      <Bird className="w-4 h-4 text-forest-600" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs text-stone-400 mb-0.5">物种类型</div>
                    <div className="text-sm text-stone-700 font-medium">
                      {species.type === 'plant' ? '植物' : '动物'} · {species.category}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-forest-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Shield className="w-4 h-4 text-forest-600" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-400 mb-0.5">保护状态</div>
                    <div className="text-sm text-stone-700 font-medium">{status.label}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-forest-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4 text-forest-600" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-400 mb-0.5">最后更新</div>
                    <div className="text-sm text-stone-700 font-medium">
                      {new Date(species.updatedAt).toLocaleDateString('zh-CN')}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Related */}
            <div className="bg-gradient-to-br from-forest-50 to-emerald-50 rounded-2xl p-6 border border-forest-100">
              <h3 className="font-serif font-bold text-forest-800 mb-3">了解更多</h3>
              <p className="text-sm text-forest-600 mb-4">
                探索更多校园{species.type === 'plant' ? '植物' : '动物'}的精彩世界
              </p>
              <Link
                to={species.type === 'plant' ? '/plants' : '/animals'}
                className="inline-flex items-center gap-2 px-4 py-2 bg-forest-600 text-white rounded-xl text-sm font-medium hover:bg-forest-700 transition-colors"
              >
                查看更多{species.type === 'plant' ? '植物' : '动物'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
