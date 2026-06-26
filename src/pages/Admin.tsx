import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';
import Modal from '../components/Modal';
import { Species } from '../types';
import {
  Shield, Plus, Pencil, Trash2, Search, TreePine, Bird,
  CheckCircle, XCircle, Clock, Eye, X
} from 'lucide-react';

type Tab = 'species' | 'submissions';

export default function Admin() {
  const { currentUser } = useAuth();
  const { species, submissions, addSpecies, updateSpecies, deleteSpecies, updateSubmission } = useData();
  const navigate = useNavigate();

  const [tab, setTab] = useState<Tab>('species');
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'plant' | 'animal'>('all');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [viewSubmission, setViewSubmission] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '', latinName: '', type: 'plant' as 'plant' | 'animal',
    category: '', description: '', habitat: '',
    characteristics: '', images: '', status: 'common' as 'common' | 'rare' | 'protected',
  });

  if (!currentUser || currentUser.role !== 'admin') {
    return <Navigate to="/login" />;
  }

  const filtered = species.filter(s => {
    if (search && !s.name.includes(search) && !s.latinName.toLowerCase().includes(search.toLowerCase())) return false;
    if (typeFilter !== 'all' && s.type !== typeFilter) return false;
    return true;
  });

  const pendingSubmissions = submissions.filter(s => s.status === 'pending');
  const processedSubmissions = submissions.filter(s => s.status !== 'pending');

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: '', latinName: '', type: 'plant', category: '', description: '', habitat: '', characteristics: '', images: '', status: 'common' });
    setShowForm(true);
  };

  const openEdit = (id: string) => {
    const s = species.find(sp => sp.id === id);
    if (!s) return;
    setEditingId(id);
    setForm({
      name: s.name, latinName: s.latinName, type: s.type, category: s.category,
      description: s.description, habitat: s.habitat,
      characteristics: s.characteristics.join('、'),
      images: s.images.join('\n'),
      status: s.status,
    });
    setShowForm(true);
  };

  const handleSave = () => {
    const data = {
      name: form.name,
      latinName: form.latinName,
      type: form.type,
      category: form.category,
      description: form.description,
      habitat: form.habitat,
      characteristics: form.characteristics.split(/[,，、\s]+/).filter(Boolean),
      images: form.images.split('\n').filter(Boolean),
      status: form.status,
    };

    if (editingId) {
      updateSpecies(editingId, data);
    } else {
      addSpecies(data);
    }
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    deleteSpecies(id);
    setDeleteConfirm(null);
  };

  const handleApproveSubmission = (id: string) => {
    const sub = submissions.find(s => s.id === id);
    if (sub) {
      addSpecies({
        name: sub.speciesName,
        latinName: '待补充',
        type: sub.type,
        category: '待分类',
        description: sub.description,
        habitat: sub.location,
        characteristics: ['用户投稿'],
        images: sub.images,
        status: 'common',
      });
      updateSubmission(id, 'approved', '已通过审核并收录');
    }
  };

  const inputClass = "w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-500 transition-all";

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="bg-gradient-to-r from-amber-600 via-amber-700 to-orange-700 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-serif text-3xl font-bold text-white">管理后台</h1>
              <p className="text-amber-100 text-sm">管理物种信息与审核用户投稿</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 relative z-10 mb-6">
        <div className="flex gap-2">
          <button
            onClick={() => setTab('species')}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm ${
              tab === 'species'
                ? 'bg-white text-forest-700 shadow-md'
                : 'bg-white/60 text-stone-500 hover:bg-white'
            }`}
          >
            物种管理 ({species.length})
          </button>
          <button
            onClick={() => setTab('submissions')}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm relative ${
              tab === 'submissions'
                ? 'bg-white text-forest-700 shadow-md'
                : 'bg-white/60 text-stone-500 hover:bg-white'
            }`}
          >
            投稿审核 ({submissions.length})
            {pendingSubmissions.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {pendingSubmissions.length}
              </span>
            )}
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {tab === 'species' && (
          <div>
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type="text"
                  placeholder="搜索物种..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-500 transition-all"
                />
              </div>
              <select
                value={typeFilter}
                onChange={e => setTypeFilter(e.target.value as any)}
                className="px-4 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500/20 appearance-none cursor-pointer"
              >
                <option value="all">全部类型</option>
                <option value="plant">植物</option>
                <option value="animal">动物</option>
              </select>
              <button
                onClick={openAdd}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-forest-600 text-white rounded-xl text-sm font-medium hover:bg-forest-700 transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" /> 添加物种
              </button>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-stone-50 border-b border-stone-100">
                      <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">物种</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase hidden md:table-cell">类型</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase hidden lg:table-cell">分类</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">状态</th>
                      <th className="text-right px-4 py-3 text-xs font-medium text-stone-500 uppercase">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-50">
                    {filtered.map(s => (
                      <tr key={s.id} className="hover:bg-stone-50/50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img src={s.images[0]} alt={s.name} className="w-10 h-10 rounded-lg object-cover" />
                            <div>
                              <div className="font-medium text-stone-800 text-sm">{s.name}</div>
                              <div className="text-xs text-stone-400 italic">{s.latinName}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <span className="inline-flex items-center gap-1 text-sm text-stone-600">
                            {s.type === 'plant' ? <TreePine className="w-3.5 h-3.5" /> : <Bird className="w-3.5 h-3.5" />}
                            {s.type === 'plant' ? '植物' : '动物'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-stone-600 hidden lg:table-cell">{s.category}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                            s.status === 'common' ? 'bg-green-100 text-green-700' :
                            s.status === 'rare' ? 'bg-amber-100 text-amber-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {s.status === 'common' ? '常见' : s.status === 'rare' ? '稀有' : '保护'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => navigate(`/detail/${s.id}`)}
                              className="p-1.5 text-stone-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
                              title="查看"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => openEdit(s.id)}
                              className="p-1.5 text-stone-400 hover:text-forest-600 hover:bg-forest-50 rounded-lg transition-colors"
                              title="编辑"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(s.id)}
                              className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="删除"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filtered.length === 0 && (
                <div className="text-center py-12 text-stone-400">
                  <p>暂无匹配的物种数据</p>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'submissions' && (
          <div className="space-y-6">
            {pendingSubmissions.length > 0 && (
              <div>
                <h3 className="font-serif font-bold text-stone-800 mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500" /> 待审核 ({pendingSubmissions.length})
                </h3>
                <div className="space-y-3">
                  {pendingSubmissions.map(sub => (
                    <div key={sub.id} className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-serif font-bold text-stone-800">{sub.speciesName}</span>
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                              {sub.type === 'plant' ? '植物' : '动物'}
                            </span>
                          </div>
                          <p className="text-sm text-stone-500 mb-2">{sub.description}</p>
                          <div className="flex items-center gap-4 text-xs text-stone-400">
                            <span>投稿人：{sub.username}</span>
                            <span>地点：{sub.location}</span>
                            <span>{new Date(sub.createdAt).toLocaleDateString('zh-CN')}</span>
                          </div>
                          {sub.images.length > 0 && (
                            <div className="flex gap-2 mt-3">
                              {sub.images.map((img, i) => (
                                <img key={i} src={img} alt="" className="w-16 h-16 rounded-lg object-cover" />
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => handleApproveSubmission(sub.id)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 transition-colors"
                          >
                            <CheckCircle className="w-3.5 h-3.5" /> 通过
                          </button>
                          <button
                            onClick={() => updateSubmission(sub.id, 'rejected', '信息不完整')}
                            className="flex items-center gap-1 px-3 py-1.5 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700 transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" /> 驳回
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {processedSubmissions.length > 0 && (
              <div>
                <h3 className="font-serif font-bold text-stone-800 mb-3">已处理 ({processedSubmissions.length})</h3>
                <div className="space-y-3">
                  {processedSubmissions.map(sub => (
                    <div key={sub.id} className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100 opacity-70">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-medium text-stone-700">{sub.speciesName}</span>
                          <span className="text-xs text-stone-400 ml-3">by {sub.username}</span>
                        </div>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                          sub.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {sub.status === 'approved' ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                          {sub.status === 'approved' ? '已通过' : '已驳回'}
                        </span>
                      </div>
                      {sub.adminNote && <p className="text-xs text-stone-400 mt-1">备注：{sub.adminNote}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {submissions.length === 0 && (
              <div className="text-center py-20">
                <Clock className="w-12 h-12 text-stone-300 mx-auto mb-4" />
                <p className="text-stone-400">暂无投稿</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        title={editingId ? '编辑物种' : '添加物种'}
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">名称 *</label>
              <input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="如：银杏" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">拉丁学名</label>
              <input value={form.latinName} onChange={e => setForm(f => ({...f, latinName: e.target.value}))} placeholder="如：Ginkgo biloba" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">类型</label>
              <select value={form.type} onChange={e => setForm(f => ({...f, type: e.target.value as any}))} className={inputClass}>
                <option value="plant">植物</option>
                <option value="animal">动物</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">分类</label>
              <input value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))} placeholder="如：乔木、鸟类" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">保护状态</label>
              <select value={form.status} onChange={e => setForm(f => ({...f, status: e.target.value as any}))} className={inputClass}>
                <option value="common">常见</option>
                <option value="rare">稀有</option>
                <option value="protected">保护</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">栖息地</label>
              <input value={form.habitat} onChange={e => setForm(f => ({...f, habitat: e.target.value}))} placeholder="分布地点" className={inputClass} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">描述</label>
            <textarea value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))} rows={3} placeholder="物种详细描述..." className={inputClass + ' resize-none'} />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">特征标签（用顿号分隔）</label>
            <input value={form.characteristics} onChange={e => setForm(f => ({...f, characteristics: e.target.value}))} placeholder="如：落叶乔木、叶片扇形、秋季金黄" className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">图片链接（每行一个）</label>
            <textarea value={form.images} onChange={e => setForm(f => ({...f, images: e.target.value}))} rows={3} placeholder="https://example.com/photo1.jpg&#10;https://example.com/photo2.jpg" className={inputClass + ' resize-none font-mono text-xs'} />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setShowForm(false)} className="px-5 py-2 text-stone-600 hover:bg-stone-100 rounded-xl text-sm font-medium transition-colors">
              取消
            </button>
            <button onClick={handleSave} disabled={!form.name} className="px-6 py-2 bg-forest-600 text-white rounded-xl text-sm font-medium hover:bg-forest-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {editingId ? '保存修改' : '添加物种'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="确认删除"
        size="sm"
      >
        <p className="text-stone-600 mb-6">确定要删除该物种信息吗？此操作不可撤销。</p>
        <div className="flex justify-end gap-3">
          <button onClick={() => setDeleteConfirm(null)} className="px-5 py-2 text-stone-600 hover:bg-stone-100 rounded-xl text-sm font-medium">取消</button>
          <button onClick={() => deleteConfirm && handleDelete(deleteConfirm)} className="px-6 py-2 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-colors">确认删除</button>
        </div>
      </Modal>
    </div>
  );
}
