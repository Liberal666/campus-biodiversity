import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import SpeciesCard from '../components/SpeciesCard';
import { TreePine, Bird, Camera, Users, ArrowRight, Sparkles, MapPin, BookOpen } from 'lucide-react';

export default function Home() {
  const { species } = useData();
  const plants = species.filter(s => s.type === 'plant');
  const animals = species.filter(s => s.type === 'animal');
  const featured = species.slice(0, 6);

  const stats = [
    { label: '植物种类', value: plants.length, icon: TreePine, color: 'from-emerald-500 to-green-600' },
    { label: '动物种类', value: animals.length, icon: Bird, color: 'from-sky-500 to-blue-600' },
    { label: '摄影作品', value: '200+', icon: Camera, color: 'from-amber-500 to-orange-600' },
    { label: '参与者', value: '500+', icon: Users, color: 'from-purple-500 to-indigo-600' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80"
            alt="Forest"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950/80 via-forest-950/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-sm mb-6 border border-white/20">
              <Sparkles className="w-4 h-4" />
              <span>探索校园自然之美</span>
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              校园
              <span className="text-forest-300">生态</span>
              图鉴
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed mb-8 max-w-xl">
              发现校园里的每一种生命，记录它们的故事。
              从古银杏到翠鸟，每一处风景都值得被看见。
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/plants"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-forest-700 rounded-xl font-semibold hover:bg-forest-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <TreePine className="w-5 h-5" />
                探索植物
              </Link>
              <Link
                to="/animals"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 backdrop-blur-md text-white rounded-xl font-semibold hover:bg-white/25 transition-all border border-white/30"
              >
                <Bird className="w-5 h-5" />
                发现动物
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-stone-50 to-transparent" />
      </section>

      {/* Stats Section */}
      <section className="relative -mt-12 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-shadow border border-stone-100"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-bold text-stone-800">{stat.value}</div>
                <div className="text-sm text-stone-500">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Section - Hero + Grid Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-800 mb-3">
            精选物种
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            校园内最具代表性的动植物，记录它们的形态特征与生活习性
          </p>
        </div>

        {/* Desktop - Hero Card + Grid */}
        <div className="hidden lg:block space-y-6">
          {/* Featured Hero Card */}
          {featured[0] && (
            <Link
              to={`/detail/${featured[0].id}`}
              className="group block bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="grid grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={featured[0].images[0]}
                    alt={featured[0].name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-forest-100 text-forest-700 mb-4 w-fit">
                    <TreePine className="w-3.5 h-3.5" />
                    {featured[0].category}
                  </span>
                  <h3 className="font-serif text-3xl font-bold text-stone-800 mb-2">
                    {featured[0].name}
                  </h3>
                  <p className="text-sm text-stone-400 italic mb-4">
                    {featured[0].latinName}
                  </p>
                  <p className="text-stone-600 leading-relaxed mb-6 line-clamp-3">
                    {featured[0].description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {featured[0].characteristics.slice(0, 4).map((c, i) => (
                      <span key={i} className="text-xs px-3 py-1.5 bg-forest-50 text-forest-600 rounded-full">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Grid of remaining species */}
          <div className="grid grid-cols-4 gap-5">
            {featured.slice(1, 6).map((s, i) => (
              <div key={s.id} className={i === 0 ? 'col-span-2' : 'col-span-1'}>
                <SpeciesCard species={s} />
              </div>
            ))}
            {/* Filler card to complete the grid */}
            <Link
              to="/plants"
              className="col-span-1 bg-gradient-to-br from-forest-50 to-emerald-50 rounded-2xl border-2 border-dashed border-forest-300 flex flex-col items-center justify-center p-6 hover:bg-forest-100 transition-colors group"
            >
              <ArrowRight className="w-8 h-8 text-forest-400 mb-3 group-hover:text-forest-600 transition-colors" />
              <span className="text-sm font-medium text-forest-600">查看更多</span>
            </Link>
          </div>
        </div>

        {/* Tablet - 2 column with first card full width */}
        <div className="hidden md:grid lg:hidden gap-5">
          <SpeciesCard species={featured[0]} />
          <div className="grid grid-cols-2 gap-5">
            {featured.slice(1, 4).map(s => (
              <SpeciesCard key={s.id} species={s} />
            ))}
          </div>
        </div>

        {/* Mobile - Single column */}
        <div className="md:hidden space-y-4">
          {featured.slice(0, 4).map(s => (
            <SpeciesCard key={s.id} species={s} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/plants"
            className="inline-flex items-center gap-2 px-8 py-4 bg-forest-600 text-white rounded-xl font-semibold hover:bg-forest-700 transition-all shadow-lg hover:shadow-xl text-lg"
          >
            查看全部物种
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-800 mb-3">
              平台特色
            </h2>
            <p className="text-stone-500">
              多维度记录校园生态，让每一次观察都有价值
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: '数字化档案',
                desc: '为校园内每一种动植物建立详尽的电子档案，包含形态描述、分布地点和高清图片。',
                gradient: 'from-forest-500 to-emerald-600',
              },
              {
                icon: Camera,
                title: '图库鉴赏',
                desc: '每个物种配有精美图片集，展示不同季节、不同角度的形态特征，支持大图浏览。',
                gradient: 'from-sky-500 to-blue-600',
              },
              {
                icon: Users,
                title: '众创共建',
                desc: '每位师生都可以提交发现线索，共同丰富校园生物多样性数据库，参与生态保护。',
                gradient: 'from-amber-500 to-orange-600',
              },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="relative group p-8 rounded-2xl bg-stone-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-stone-100"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-stone-800 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-stone-500 leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest-700 via-forest-800 to-forest-900" />
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1920&q=80")', backgroundSize: 'cover', backgroundPosition: 'center'}} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            发现了校园里的新物种？
          </h2>
          <p className="text-forest-200 text-lg mb-8 max-w-2xl mx-auto">
            登录后即可提交你的发现，与全校师生分享你的观察成果。每一条记录都是对校园生态的珍贵贡献。
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-forest-700 rounded-xl font-bold text-lg hover:bg-forest-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            <MapPin className="w-5 h-5" />
            开始记录
          </Link>
        </div>
      </section>
    </div>
  );
}
