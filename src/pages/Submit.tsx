import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  PenLine, MapPin, Camera, Send, AlertCircle, CheckCircle, TreePine, Bird, Sparkles,
  Upload, X, Image as ImageIcon
} from 'lucide-react';

export default function Submit() {
  const { currentUser } = useAuth();
  const { addSubmission } = useData();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [speciesName, setSpeciesName] = useState('');
  const [type, setType] = useState<'plant' | 'animal'>('plant');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Image recognition simulation
  const [recognizing, setRecognizing] = useState(false);
  const [recognitionResult, setRecognitionResult] = useState<string[]>([]);

  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!speciesName || !location || !description) {
      setError('请填写所有必填字段');
      return;
    }

    const allImages = [...uploadedImages];
    if (imageUrl) allImages.push(imageUrl);

    addSubmission({
      userId: currentUser.id,
      username: currentUser.nickname,
      speciesName,
      type,
      location,
      description,
      images: allImages,
    });

    setSuccess(true);
    setTimeout(() => navigate('/'), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      if (!file.type.startsWith('image/')) {
        setError('请选择图片文件');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setUploadedImages(prev => [...prev, result]);
        }
      };
      reader.readAsDataURL(file);
    });

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeUploadedImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleImageRecognition = () => {
    if (!imageUrl) {
      setError('请先输入图片链接');
      return;
    }
    setRecognizing(true);
    setRecognitionResult([]);

    // Simulate AI recognition
    setTimeout(() => {
      const mockResults = type === 'plant'
        ? ['银杏 (87%)', '水杉 (12%)', '枫杨 (6%)']
        : ['白鹭 (82%)', '夜鹭 (15%)', '苍鹭 (8%)'];
      setRecognitionResult(mockResults);
      setRecognizing(false);
    }, 1500);
  };

  const inputClass = "w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-500 transition-all";

  if (success) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center animate-in">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-stone-800 mb-2">投稿成功！</h2>
          <p className="text-stone-500">您的发现已提交，等待管理员审核。</p>
          <p className="text-sm text-stone-400 mt-2">正在返回首页...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="bg-gradient-to-r from-forest-600 via-emerald-600 to-teal-600 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
              <PenLine className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-serif text-3xl font-bold text-white">提交发现</h1>
              <p className="text-forest-100 text-sm">记录你在校园中发现的新物种</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
            <h2 className="font-serif font-bold text-stone-800 mb-5 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-forest-600" />
              基本信息
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">物种名称 *</label>
                  <input
                    value={speciesName}
                    onChange={e => setSpeciesName(e.target.value)}
                    placeholder="你发现了什么？"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">类型</label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setType('plant')}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all border ${
                        type === 'plant'
                          ? 'bg-forest-100 text-forest-700 border-forest-300'
                          : 'bg-white text-stone-500 border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <TreePine className="w-4 h-4" /> 植物
                    </button>
                    <button
                      type="button"
                      onClick={() => setType('animal')}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all border ${
                        type === 'animal'
                          ? 'bg-sky-100 text-sky-700 border-sky-300'
                          : 'bg-white text-stone-500 border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <Bird className="w-4 h-4" /> 动物
                    </button>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> 发现地点 *</span>
                </label>
                <input
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  placeholder="在校园哪里发现的？"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">详细描述 *</label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  rows={4}
                  placeholder="描述你看到的物种特征、行为、数量等..."
                  className={inputClass + ' resize-none'}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
            <h2 className="font-serif font-bold text-stone-800 mb-5 flex items-center gap-2">
              <Camera className="w-5 h-5 text-forest-600" />
              图片上传
            </h2>
            <div className="space-y-4">
              {/* Local Upload */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">本地上传</label>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/*"
                  multiple
                  className="hidden"
                />
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-stone-300 rounded-xl p-6 text-center cursor-pointer hover:border-forest-500 hover:bg-forest-50/50 transition-all"
                >
                  <Upload className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                  <p className="text-sm text-stone-600 font-medium">点击上传图片</p>
                  <p className="text-xs text-stone-400 mt-1">支持 JPG、PNG、GIF 格式，可多选</p>
                </div>
              </div>

              {/* Uploaded Images Preview */}
              {uploadedImages.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {uploadedImages.map((img, index) => (
                    <div key={index} className="relative group">
                      <img src={img} alt={`上传图片 ${index + 1}`} className="w-full h-32 object-cover rounded-xl" />
                      <button
                        type="button"
                        onClick={() => removeUploadedImage(index)}
                        className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-stone-200"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white px-2 text-stone-400">或</span>
                </div>
              </div>

              {/* URL Input */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">图片链接</label>
                <input
                  value={imageUrl}
                  onChange={e => setImageUrl(e.target.value)}
                  placeholder="https://example.com/photo.jpg"
                  className={inputClass + ' font-mono text-xs'}
                />
                <p className="text-xs text-stone-400 mt-1.5">粘贴图片的网络链接地址</p>
              </div>

              {imageUrl && (
                <div className="relative">
                  <img src={imageUrl} alt="预览" className="w-full max-h-64 object-contain rounded-xl bg-stone-50" />
                </div>
              )}

              {/* AI Recognition */}
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border border-purple-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-purple-800 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    AI 智能识别
                  </h3>
                  <button
                    type="button"
                    onClick={handleImageRecognition}
                    disabled={!imageUrl || recognizing}
                    className="px-4 py-1.5 bg-purple-600 text-white rounded-lg text-xs font-medium hover:bg-purple-700 transition-colors disabled:opacity-50"
                  >
                    {recognizing ? '识别中...' : '开始识别'}
                  </button>
                </div>
                {recognizing && (
                  <div className="flex items-center gap-2 text-sm text-purple-600">
                    <div className="w-4 h-4 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
                    正在分析图片...
                  </div>
                )}
                {recognitionResult.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs text-purple-600 mb-2">可能的识别结果：</p>
                    {recognitionResult.map((r, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSpeciesName(r.split(' (')[0])}
                        className="block w-full text-left px-3 py-2 bg-white rounded-lg text-sm text-stone-700 hover:bg-purple-100 transition-colors border border-purple-100"
                      >
                        {r}
                      </button>
                    ))}
                    <p className="text-xs text-purple-400 mt-2">点击结果可快速填入物种名称</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-forest-600 to-forest-700 text-white rounded-xl font-semibold text-lg hover:from-forest-700 hover:to-forest-800 transition-all shadow-lg hover:shadow-xl"
          >
            <Send className="w-5 h-5" />
            提交发现
          </button>
        </form>
      </section>
    </div>
  );
}
