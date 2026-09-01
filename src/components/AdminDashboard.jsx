import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, ArrowUp, ArrowDown, Eye, EyeOff, 
  Upload, Check, X, Image as ImageIcon, Sparkles, Sliders, Save, ArrowLeft, RefreshCw
} from 'lucide-react';
import { 
  getPortfolioItems, 
  addPortfolioItem, 
  updatePortfolioItem, 
  deletePortfolioItem, 
  reorderPortfolioItems,
  subscribePortfolio
} from '../services/portfolioService';

export default function AdminDashboard({ onClose }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Form State for Add / Edit
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    imagePreview: '',
    enabled: true,
    order: 1
  });

  const loadData = async () => {
    setLoading(true);
    const data = await getPortfolioItems();
    setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    const unsub = subscribePortfolio((newItems) => setItems(newItems));
    return () => unsub();
  }, []);

  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          image: reader.result,
          imagePreview: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      image: '',
      imagePreview: '',
      enabled: true,
      order: items.length + 1
    });
    setEditingItem(null);
  };

  const handleOpenAddModal = () => {
    resetForm();
    setShowAddModal(true);
  };

  const handleOpenEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title || '',
      description: item.description || '',
      image: item.image || '',
      imagePreview: item.image || item.fallbackImage || '',
      enabled: item.enabled !== false,
      order: item.order || 1
    });
  };

  const handleSaveItem = async (e) => {
    e.preventDefault();
    if (!formData.title) return alert('Title is required');

    if (editingItem) {
      await updatePortfolioItem(editingItem.id, {
        title: formData.title,
        description: formData.description,
        image: formData.image || editingItem.image,
        enabled: formData.enabled,
        order: Number(formData.order)
      });
      setEditingItem(null);
    } else {
      await addPortfolioItem({
        title: formData.title,
        description: formData.description,
        image: formData.image || '/assets/artist/artist-reference-01.png',
        enabled: formData.enabled,
        order: Number(formData.order)
      });
      setShowAddModal(false);
    }

    resetForm();
  };

  const handleDelete = async (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      await deletePortfolioItem(id);
    }
  };

  const handleToggleEnabled = async (item) => {
    await updatePortfolioItem(item.id, { enabled: !item.enabled });
  };

  const handleMoveUp = async (index) => {
    if (index === 0) return;
    const newItems = [...items];
    const temp = newItems[index];
    newItems[index] = newItems[index - 1];
    newItems[index - 1] = temp;
    const reorderedIds = newItems.map(it => it.id);
    await reorderPortfolioItems(reorderedIds);
  };

  const handleMoveDown = async (index) => {
    if (index === items.length - 1) return;
    const newItems = [...items];
    const temp = newItems[index];
    newItems[index] = newItems[index + 1];
    newItems[index + 1] = temp;
    const reorderedIds = newItems.map(it => it.id);
    await reorderPortfolioItems(reorderedIds);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#5A1C22]/95 backdrop-blur-xl text-[#FBF0ED] p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/20 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E5B8BC] text-[#5A1C22] flex items-center justify-center font-bold shadow-lg">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Portfolio CMS Admin
              </h1>
              <p className="text-xs text-[#E5B8BC] font-light">
                Manage the public 3D rotating portfolio wheel in real-time
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenAddModal}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E5B8BC] hover:bg-[#DAA4AA] text-[#5A1C22] font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
            >
              <Plus className="w-4 h-4" />
              Add Portfolio Artwork
            </button>

            {onClose && (
              <button
                onClick={onClose}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs border border-white/20 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                Return to Site
              </button>
            )}
          </div>
        </div>

        {/* Info Banner */}
        <div className="p-4 rounded-2xl bg-white/10 border border-white/15 mb-8 flex items-center justify-between text-xs text-white/90">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#E5B8BC]" />
            <span>Changes made here persist to the database and update the public 3D rotating section instantly.</span>
          </div>
          <button
            onClick={loadData}
            className="flex items-center gap-1.5 text-[11px] underline text-[#E5B8BC] hover:text-white"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} /> Refresh
          </button>
        </div>

        {/* Portfolio Items Table/Grid */}
        <div className="bg-white/5 border border-white/15 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between">
            <span className="font-serif text-lg font-bold text-white">
              Portfolio Items ({items.length} Total, {items.filter(i => i.enabled !== false).length} Enabled)
            </span>
            <span className="text-xs text-white/60">
              Use ↑ ↓ to reorder items around the circle
            </span>
          </div>

          {items.length === 0 ? (
            <div className="p-12 text-center text-white/60">
              <ImageIcon className="w-10 h-10 mx-auto mb-2 opacity-50" />
              <p>No portfolio items found. Click "Add Portfolio Artwork" to add your first piece.</p>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {items.map((item, idx) => (
                <div 
                  key={item.id}
                  className={`p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors ${
                    item.enabled === false ? 'opacity-50 bg-black/20' : 'hover:bg-white/5'
                  }`}
                >
                  
                  {/* Left: Thumbnail & Details */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <span className="font-mono text-xs text-[#E5B8BC] w-6 text-center font-bold">
                      #{idx + 1}
                    </span>

                    <div className="w-16 h-20 rounded-xl overflow-hidden bg-black/40 border border-white/20 shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          if (item.fallbackImage) e.currentTarget.src = item.fallbackImage;
                        }}
                      />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif text-base font-bold text-white">
                          {item.title}
                        </h4>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.enabled !== false 
                            ? 'bg-[#E5B8BC] text-[#5A1C22]' 
                            : 'bg-white/20 text-white/70'
                        }`}>
                          {item.enabled !== false ? 'Enabled' : 'Disabled'}
                        </span>
                      </div>

                      {item.description && (
                        <p className="text-xs text-white/70 font-light mt-1 max-w-md">
                          {item.description}
                        </p>
                      )}

                      <span className="text-[10px] text-white/40 block mt-1 font-mono">
                        Path: {item.image}
                      </span>
                    </div>
                  </div>

                  {/* Right: Action Buttons */}
                  <div className="flex items-center gap-2 shrink-0">
                    
                    {/* Reorder Buttons */}
                    <button
                      onClick={() => handleMoveUp(idx)}
                      disabled={idx === 0}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 border border-white/10"
                      title="Move Up"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleMoveDown(idx)}
                      disabled={idx === items.length - 1}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 border border-white/10"
                      title="Move Down"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>

                    {/* Enable / Disable Toggle */}
                    <button
                      onClick={() => handleToggleEnabled(item)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                        item.enabled !== false 
                          ? 'bg-[#E5B8BC] text-[#5A1C22] border-[#E5B8BC]' 
                          : 'bg-white/10 text-white border-white/20'
                      }`}
                      title={item.enabled !== false ? "Disable item on public site" : "Enable item on public site"}
                    >
                      {item.enabled !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span className="hidden md:inline">{item.enabled !== false ? 'Hide' : 'Show'}</span>
                    </button>

                    {/* Edit */}
                    <button
                      onClick={() => handleOpenEditModal(item)}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10"
                      title="Edit Item"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => handleDelete(item.id, item.title)}
                      className="p-2 rounded-xl bg-red-500/20 hover:bg-red-500/40 text-red-200 border border-red-500/30"
                      title="Delete Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Form for Add / Edit */}
        {(showAddModal || editingItem) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
            <div className="relative w-full max-w-xl bg-[#FBF0ED] text-[#5A1C22] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#5A1C22]/30 max-h-[90vh] overflow-y-auto">
              
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingItem(null);
                }}
                className="absolute top-6 right-6 p-2 rounded-full bg-[#5A1C22] text-[#FBF0ED]"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="font-serif text-2xl font-bold text-[#5A1C22] mb-6">
                {editingItem ? 'Edit Portfolio Artwork' : 'Add New Portfolio Artwork'}
              </h2>

              <form onSubmit={handleSaveItem} className="space-y-4">
                
                {/* Title */}
                <div>
                  <label className="text-xs font-bold text-[#5A1C22] block mb-1 uppercase tracking-wider">
                    Artwork Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Signature Curl Style 05"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-white border border-[#E8D2CC] focus:border-[#5A1C22] text-[#5A1C22] p-3.5 rounded-xl text-sm outline-none"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="text-xs font-bold text-[#5A1C22] block mb-1 uppercase tracking-wider">
                    Short Description (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Brief description of the technique or style"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-white border border-[#E8D2CC] focus:border-[#5A1C22] text-[#5A1C22] p-3 rounded-xl text-xs outline-none"
                  />
                </div>

                {/* Image Upload / File Input */}
                <div>
                  <label className="text-xs font-bold text-[#5A1C22] block mb-1 uppercase tracking-wider">
                    Upload Image File or URL *
                  </label>
                  
                  <div className="flex flex-col gap-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="text-xs text-[#5A1C22] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#5A1C22] file:text-[#FBF0ED] hover:file:bg-[#401317] cursor-pointer"
                    />

                    <div className="text-xs text-[#5A1C22]/60 text-center font-bold uppercase tracking-widest my-1">OR ENTER PATH</div>

                    <input
                      type="text"
                      placeholder="e.g. /assets/artist/artist-reference-01.png or URL"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value, imagePreview: e.target.value })}
                      className="w-full bg-white border border-[#E8D2CC] focus:border-[#5A1C22] text-[#5A1C22] p-3 rounded-xl text-xs outline-none"
                    />
                  </div>

                  {/* Image Live Preview */}
                  {formData.imagePreview && (
                    <div className="mt-3 p-3 rounded-xl bg-white border border-[#E8D2CC] flex items-center gap-3">
                      <div className="w-16 h-20 rounded-lg overflow-hidden bg-black/10 shrink-0">
                        <img
                          src={formData.imagePreview}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-[#5A1C22] block">Image Preview</span>
                        <span className="text-[10px] text-[#5A1C22]/70">Ready to save to portfolio</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Enabled Switch & Order */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="text-xs font-bold text-[#5A1C22] block mb-1 uppercase tracking-wider">
                      Sequence Order
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={formData.order}
                      onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                      className="w-full bg-white border border-[#E8D2CC] focus:border-[#5A1C22] text-[#5A1C22] p-3 rounded-xl text-xs outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#5A1C22] block mb-1 uppercase tracking-wider">
                      Visibility State
                    </label>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, enabled: !formData.enabled })}
                      className={`w-full p-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                        formData.enabled 
                          ? 'bg-[#5A1C22] text-[#FBF0ED] border-[#5A1C22]' 
                          : 'bg-white text-[#5A1C22] border-[#E8D2CC]'
                      }`}
                    >
                      {formData.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      <span>{formData.enabled ? 'Enabled' : 'Disabled'}</span>
                    </button>
                  </div>
                </div>

                {/* Submit Actions */}
                <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#E8D2CC]">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(false);
                      setEditingItem(null);
                    }}
                    className="px-5 py-2.5 rounded-full bg-white text-[#5A1C22] font-semibold text-xs border border-[#E8D2CC]"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#5A1C22] text-[#FBF0ED] font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-[#401317]"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingItem ? 'Save Changes' : 'Create Portfolio Item'}</span>
                  </button>
                </div>

              </form>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
