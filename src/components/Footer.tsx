import { Leaf, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-forest-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-forest-700 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-forest-300" />
              </div>
              <span className="font-serif font-bold text-lg text-white">校园生态图鉴</span>
            </div>
            <p className="text-sm text-forest-400 leading-relaxed">
              记录校园内的每一种生命，让师生更好地了解和保护身边的自然生态。
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-3">快速导航</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="text-forest-400 hover:text-white transition-colors">首页</a></li>
              <li><a href="/plants" className="text-forest-400 hover:text-white transition-colors">植物图鉴</a></li>
              <li><a href="/animals" className="text-forest-400 hover:text-white transition-colors">动物图鉴</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-3">关于我们</h3>
            <p className="text-sm text-forest-400 leading-relaxed">
              本平台致力于建立校园生物多样性数字档案，鼓励师生共同参与校园生态观察与保护。
            </p>
          </div>
        </div>
        <div className="border-t border-forest-800 mt-8 pt-6 text-center text-sm text-forest-500">
          Campus Biodiversity Platform &copy; {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
}
