import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, ArrowUp, ArrowDown, Eye, EyeOff, 
  Upload, Check, X, Image as ImageIcon, Sparkles, Sliders, Save, ArrowLeft, RefreshCw,
  Lock, LogOut, Layout, Video, Scissors, HelpCircle, Settings, Layers
} from 'lucide-react';
import { 
  getCMSData, 
  saveCMSData, 
  subscribeCMS,
  verifyAdminLogin, 
  isAdminAuthenticated, 
  logoutAdmin 
} from '../services/cmsService';

export default function AdminDashboard({ onClose }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loadingAuth, setLoadingAuth] = useState(false);

  const [activeTab, setActiveTab] = useState('hero');
  const [cmsData, setCmsData] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState('');

  // Form State for Modals
  const [activeModal, setActiveModal] = useState(null); // 'portfolio' | 'reel' | 'transformation' | 'service'
  const [editingItem, setEditingItem] = useState(null);
  const [modalFormData, setModalFormData] = useState({});

  useEffect(() => {
    setIsAuthenticated(isAdminAuthenticated());
  }, []);

  const loadData = async () => {
    const data = await getCMSData();
    setCmsData(data);
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
      const unsub = subscribeCMS(data => setCmsData(data));
      return () => unsub();
    }
  }, [isAuthenticated]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoadingAuth(true);

    const res = await verifyAdminLogin(passwordInput);
    setLoadingAuth(false);

    if (res.success) {
      setIsAuthenticated(true);
      setPasswordInput('');
    } else {
      setLoginError(res.error || 'Invalid password credential');
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setIsAuthenticated(false);
    if (onClose) onClose();
  };

  const handleSaveFullCMS = async (updated) => {
    const dataToSave = updated || cmsData;
    await saveCMSData(dataToSave);
    setSaveSuccess('CMS changes saved persistently!');
    setTimeout(() => setSaveSuccess(''), 3000);
  };

  // IMAGE FILE HELPER
  const handleFileRead = (file, callback) => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => callback(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // ==================== AUTHENTICATION SCREEN ====================
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[#5A1C22]/95 backdrop-blur-xl text-[#FBF0ED] flex items-center justify-center p-4">
        <div className="relative w-full max-w-md bg-[#FBF0ED] text-[#5A1C22] rounded-3xl p-8 shadow-2xl border border-[#5A1C22]/30">
          
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-[#5A1C22] text-[#FBF0ED] flex items-center justify-center mx-auto mb-4 shadow-xl">
              <Lock className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-[#5A1C22]">AESTHERA CMS</h2>
            <p className="text-xs text-[#5A1C22]/80 mt-1 font-light">
              Enter Administrator Password to Access Portal
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider block mb-1.5 text-[#5A1C22]">
                Admin Password
              </label>
              <input
                type="password"
                required
                placeholder="Enter password..."
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-white border border-[#E8D2CC] focus:border-[#5A1C22] p-3.5 rounded-2xl text-sm outline-none text-[#5A1C22]"
              />
              <span className="text-[10px] text-[#5A1C22]/60 mt-1 block">
                (Demo Default: <code className="font-bold text-[#5A1C22]">aesthera2026</code> or set VITE_ADMIN_PASSWORD in Vercel)
              </span>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-100 text-red-700 text-xs font-semibold">
                {loginError}
              </div>
            )}

            <div className="pt-2 flex items-center justify-between gap-3">
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 rounded-full bg-white border border-[#E8D2CC] text-[#5A1C22] text-xs font-semibold"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                disabled={loadingAuth}
                className="flex-1 py-3.5 rounded-full bg-[#5A1C22] text-[#FBF0ED] font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-[#401317] transition-all disabled:opacity-50"
              >
                {loadingAuth ? 'Verifying...' : 'Unlock CMS Portal'}
              </button>
            </div>
          </form>

        </div>
      </div>
    );
  }

  if (!cmsData) {
    return (
      <div className="fixed inset-0 z-50 bg-[#5A1C22] text-white flex items-center justify-center">
        <RefreshCw className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  // ==================== MAIN ADMIN DASHBOARD ====================
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#5A1C22]/95 backdrop-blur-2xl text-[#FBF0ED] p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/20 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E5B8BC] text-[#5A1C22] flex items-center justify-center font-bold shadow-lg">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
                AESTHERA Salon CMS
              </h1>
              <p className="text-xs text-[#E5B8BC] font-light">
                Centralized management for public website content & WhatsApp booking
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {saveSuccess && (
              <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold animate-pulse">
                ✓ {saveSuccess}
              </span>
            )}

            <button
              onClick={() => handleSaveFullCMS()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E5B8BC] hover:bg-[#DAA4AA] text-[#5A1C22] font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
            >
              <Save className="w-4 h-4" />
              Save All Changes
            </button>

            <button
              onClick={handleLogout}
              className="p-2.5 rounded-full bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30"
              title="Logout Administrator"
            >
              <LogOut className="w-4 h-4" />
            </button>

            {onClose && (
              <button
                onClick={onClose}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs border border-white/20 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                Return to Site
              </button>
            )}
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-white/15 pb-4">
          {[
            { id: 'hero', label: 'Hero Section', icon: Layout },
            { id: 'portfolio', label: '3D Rotating Showcase', icon: Layers },
            { id: 'reels', label: 'Instagram Reels', icon: Video },
            { id: 'transformations', label: 'Before & After', icon: Sliders },
            { id: 'services', label: 'Custom Curl Services', icon: Scissors },
            { id: 'general', label: 'General & WhatsApp', icon: Settings },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all border ${
                  isActive 
                    ? 'bg-[#E5B8BC] text-[#5A1C22] border-[#E5B8BC] shadow-lg scale-105' 
                    : 'bg-white/5 text-white/80 hover:bg-white/10 border-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ================= TAB 1: HERO SECTION ================= */}
        {activeTab === 'hero' && (
          <div className="bg-white/5 border border-white/15 rounded-3xl p-6 sm:p-8 space-y-6 max-w-4xl shadow-2xl">
            <h3 className="font-serif text-xl font-bold text-white border-b border-white/10 pb-3 flex items-center gap-2">
              <Layout className="w-5 h-5 text-[#E5B8BC]" />
              Manage Homepage Hero Section
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#E5B8BC] block mb-1 uppercase tracking-wider">
                  Hero Main Heading (Supports line breaks)
                </label>
                <textarea
                  rows={2}
                  value={cmsData.hero.heading}
                  onChange={(e) => {
                    const updated = { ...cmsData, hero: { ...cmsData.hero, heading: e.target.value } };
                    setCmsData(updated);
                  }}
                  className="w-full bg-black/40 border border-white/20 text-white p-3.5 rounded-2xl text-sm font-serif outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#E5B8BC] block mb-1 uppercase tracking-wider">
                  Hero Description Paragraph
                </label>
                <textarea
                  rows={3}
                  value={cmsData.hero.description}
                  onChange={(e) => {
                    const updated = { ...cmsData, hero: { ...cmsData.hero, description: e.target.value } };
                    setCmsData(updated);
                  }}
                  className="w-full bg-black/40 border border-white/20 text-white p-3.5 rounded-2xl text-xs leading-relaxed outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#E5B8BC] block mb-1 uppercase tracking-wider">
                    Hero CTA Button Text
                  </label>
                  <input
                    type="text"
                    value={cmsData.hero.ctaText}
                    onChange={(e) => {
                      const updated = { ...cmsData, hero: { ...cmsData.hero, ctaText: e.target.value } };
                      setCmsData(updated);
                    }}
                    className="w-full bg-black/40 border border-white/20 text-white p-3.5 rounded-2xl text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#E5B8BC] block mb-1 uppercase tracking-wider">
                    WhatsApp Pre-filled Message
                  </label>
                  <input
                    type="text"
                    value={cmsData.hero.whatsappMessage}
                    onChange={(e) => {
                      const updated = { ...cmsData, hero: { ...cmsData.hero, whatsappMessage: e.target.value } };
                      setCmsData(updated);
                    }}
                    className="w-full bg-black/40 border border-white/20 text-white p-3.5 rounded-2xl text-xs outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#E5B8BC] block mb-1 uppercase tracking-wider">
                  Hero Image Path or Upload
                </label>
                <div className="flex items-center gap-3 mb-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      handleFileRead(e.target.files[0], (dataUrl) => {
                        const updated = { ...cmsData, hero: { ...cmsData.hero, image: dataUrl } };
                        setCmsData(updated);
                      });
                    }}
                    className="text-xs text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#E5B8BC] file:text-[#5A1C22] file:font-bold cursor-pointer"
                  />
                </div>
                <input
                  type="text"
                  value={cmsData.hero.image}
                  onChange={(e) => {
                    const updated = { ...cmsData, hero: { ...cmsData.hero, image: e.target.value } };
                    setCmsData(updated);
                  }}
                  className="w-full bg-black/40 border border-white/20 text-white p-3 rounded-2xl text-xs outline-none"
                />
              </div>
            </div>

            <button
              onClick={() => handleSaveFullCMS()}
              className="px-6 py-3 rounded-full bg-[#E5B8BC] text-[#5A1C22] font-bold text-xs uppercase tracking-wider shadow-lg"
            >
              Save Hero Changes
            </button>
          </div>
        )}

        {/* ================= TAB 2: 3D ROTATING SHOWCASE ================= */}
        {activeTab === 'portfolio' && (
          <div className="bg-white/5 border border-white/15 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#E5B8BC]" />
                  Manage 3D Rotating Portfolio Wheel
                </h3>
                <p className="text-xs text-white/70">Adding new artworks automatically adds them to the 3D rotating wheel.</p>
              </div>

              <button
                onClick={() => {
                  setEditingItem(null);
                  setModalFormData({ title: '', description: '', image: '', enabled: true, order: (cmsData.portfolio?.length || 0) + 1 });
                  setActiveModal('portfolio');
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#E5B8BC] text-[#5A1C22] font-bold text-xs uppercase shadow-md"
              >
                <Plus className="w-4 h-4" /> Add Artwork
              </button>
            </div>

            <div className="divide-y divide-white/10">
              {cmsData.portfolio?.map((item, idx) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[#E5B8BC] font-bold">#{idx + 1}</span>
                    <div className="w-14 h-16 rounded-xl overflow-hidden bg-black/40 border border-white/20 shrink-0">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-white">{item.title}</h4>
                      <p className="text-xs text-white/60 font-light truncate max-w-xs">{item.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const updatedList = [...cmsData.portfolio];
                        if (idx > 0) {
                          const temp = updatedList[idx];
                          updatedList[idx] = updatedList[idx - 1];
                          updatedList[idx - 1] = temp;
                          handleSaveFullCMS({ ...cmsData, portfolio: updatedList });
                        }
                      }}
                      disabled={idx === 0}
                      className="p-2 rounded-xl bg-white/10 disabled:opacity-30 text-white"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        const updatedList = [...cmsData.portfolio];
                        if (idx < updatedList.length - 1) {
                          const temp = updatedList[idx];
                          updatedList[idx] = updatedList[idx + 1];
                          updatedList[idx + 1] = temp;
                          handleSaveFullCMS({ ...cmsData, portfolio: updatedList });
                        }
                      }}
                      disabled={idx === cmsData.portfolio.length - 1}
                      className="p-2 rounded-xl bg-white/10 disabled:opacity-30 text-white"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        const updatedList = cmsData.portfolio.map(it => it.id === item.id ? { ...it, enabled: !it.enabled } : it);
                        handleSaveFullCMS({ ...cmsData, portfolio: updatedList });
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${item.enabled !== false ? 'bg-[#E5B8BC] text-[#5A1C22]' : 'bg-white/10 text-white'}`}
                    >
                      {item.enabled !== false ? 'Enabled' : 'Disabled'}
                    </button>
                    <button
                      onClick={() => {
                        const updatedList = cmsData.portfolio.filter(it => it.id !== item.id);
                        handleSaveFullCMS({ ...cmsData, portfolio: updatedList });
                      }}
                      className="p-2 rounded-xl bg-red-500/20 text-red-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 3: INSTAGRAM REELS ================= */}
        {activeTab === 'reels' && (
          <div className="bg-white/5 border border-white/15 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                  <Video className="w-5 h-5 text-[#E5B8BC]" />
                  Manage Instagram Reels Section
                </h3>
                <p className="text-xs text-white/70">Add or update official Instagram Reel IDs/URLs for vertical cards.</p>
              </div>

              <button
                onClick={() => {
                  setEditingItem(null);
                  setModalFormData({ title: '', reelId: '', caption: '', enabled: true });
                  setActiveModal('reel');
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#E5B8BC] text-[#5A1C22] font-bold text-xs uppercase shadow-md"
              >
                <Plus className="w-4 h-4" /> Add Reel
              </button>
            </div>

            <div className="divide-y divide-white/10">
              {cmsData.reels?.map((reel, idx) => (
                <div key={reel.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-sm font-bold text-white">{reel.title}</h4>
                    <span className="text-xs text-[#E5B8BC] font-mono block">Reel ID: {reel.reelId}</span>
                    {reel.caption && <p className="text-xs text-white/60 font-light mt-0.5">{reel.caption}</p>}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const updated = cmsData.reels.map(r => r.id === reel.id ? { ...r, enabled: !r.enabled } : r);
                        handleSaveFullCMS({ ...cmsData, reels: updated });
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${reel.enabled !== false ? 'bg-[#E5B8BC] text-[#5A1C22]' : 'bg-white/10 text-white'}`}
                    >
                      {reel.enabled !== false ? 'Enabled' : 'Disabled'}
                    </button>
                    <button
                      onClick={() => {
                        const updated = cmsData.reels.filter(r => r.id !== reel.id);
                        handleSaveFullCMS({ ...cmsData, reels: updated });
                      }}
                      className="p-2 rounded-xl bg-red-500/20 text-red-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 4: BEFORE & AFTER ================= */}
        {activeTab === 'transformations' && (
          <div className="bg-white/5 border border-white/15 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-[#E5B8BC]" />
                  Manage Before & After Transformations
                </h3>
                <p className="text-xs text-white/70">Connects directly to the Curved Gallery Before/After slider.</p>
              </div>

              <button
                onClick={() => {
                  setEditingItem(null);
                  setModalFormData({ title: '', beforeImage: '', afterImage: '', description: '', enabled: true });
                  setActiveModal('transformation');
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#E5B8BC] text-[#5A1C22] font-bold text-xs uppercase shadow-md"
              >
                <Plus className="w-4 h-4" /> Add Transformation
              </button>
            </div>

            <div className="divide-y divide-white/10">
              {cmsData.transformations?.map((trans, idx) => (
                <div key={trans.id} className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex gap-1 shrink-0">
                      <img src={trans.beforeImage} alt="Before" className="w-10 h-14 object-cover rounded-lg border border-white/20 grayscale" />
                      <img src={trans.afterImage} alt="After" className="w-10 h-14 object-cover rounded-lg border border-white/20" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-white">{trans.title}</h4>
                      <p className="text-xs text-white/60 font-light truncate max-w-xs">{trans.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const updated = cmsData.transformations.map(t => t.id === trans.id ? { ...t, enabled: !t.enabled } : t);
                        handleSaveFullCMS({ ...cmsData, transformations: updated });
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${trans.enabled !== false ? 'bg-[#E5B8BC] text-[#5A1C22]' : 'bg-white/10 text-white'}`}
                    >
                      {trans.enabled !== false ? 'Enabled' : 'Disabled'}
                    </button>
                    <button
                      onClick={() => {
                        const updated = cmsData.transformations.filter(t => t.id !== trans.id);
                        handleSaveFullCMS({ ...cmsData, transformations: updated });
                      }}
                      className="p-2 rounded-xl bg-red-500/20 text-red-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 5: SERVICES ================= */}
        {activeTab === 'services' && (
          <div className="bg-white/5 border border-white/15 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                  <Scissors className="w-5 h-5 text-[#E5B8BC]" />
                  Manage Custom Curl Services
                </h3>
              </div>

              <button
                onClick={() => {
                  setEditingItem(null);
                  setModalFormData({ title: '', category: 'cuts', duration: '60 min', description: '', curlTypes: 'Types 2A to 4C', popular: false, enabled: true });
                  setActiveModal('service');
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#E5B8BC] text-[#5A1C22] font-bold text-xs uppercase shadow-md"
              >
                <Plus className="w-4 h-4" /> Add Service
              </button>
            </div>

            <div className="divide-y divide-white/10">
              {cmsData.services?.map((svc) => (
                <div key={svc.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs font-mono uppercase">{svc.category}</span>
                      <h4 className="font-serif text-sm font-bold text-white">{svc.title}</h4>
                    </div>
                    <p className="text-xs text-white/60 font-light mt-0.5">{svc.duration} • {svc.curlTypes}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const updated = cmsData.services.map(s => s.id === svc.id ? { ...s, enabled: !s.enabled } : s);
                        handleSaveFullCMS({ ...cmsData, services: updated });
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${svc.enabled !== false ? 'bg-[#E5B8BC] text-[#5A1C22]' : 'bg-white/10 text-white'}`}
                    >
                      {svc.enabled !== false ? 'Enabled' : 'Disabled'}
                    </button>
                    <button
                      onClick={() => {
                        const updated = cmsData.services.filter(s => s.id !== svc.id);
                        handleSaveFullCMS({ ...cmsData, services: updated });
                      }}
                      className="p-2 rounded-xl bg-red-500/20 text-red-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 6: GENERAL & WHATSAPP ================= */}
        {activeTab === 'general' && (
          <div className="bg-white/5 border border-white/15 rounded-3xl p-6 sm:p-8 space-y-6 max-w-4xl shadow-2xl">
            <h3 className="font-serif text-xl font-bold text-white border-b border-white/10 pb-3 flex items-center gap-2">
              <Settings className="w-5 h-5 text-[#E5B8BC]" />
              General Salon & WhatsApp Settings
            </h3>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#E5B8BC] block mb-1 uppercase tracking-wider">
                    Salon Name
                  </label>
                  <input
                    type="text"
                    value={cmsData.general?.salonName || 'AESTHERA'}
                    onChange={(e) => {
                      const updated = { ...cmsData, general: { ...cmsData.general, salonName: e.target.value } };
                      setCmsData(updated);
                    }}
                    className="w-full bg-black/40 border border-white/20 text-white p-3 rounded-2xl text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#E5B8BC] block mb-1 uppercase tracking-wider">
                    WhatsApp Booking Number
                  </label>
                  <input
                    type="text"
                    value={cmsData.general?.phone || '+91 80803 42237'}
                    onChange={(e) => {
                      const updated = { ...cmsData, general: { ...cmsData.general, phone: e.target.value } };
                      setCmsData(updated);
                    }}
                    className="w-full bg-black/40 border border-white/20 text-white p-3 rounded-2xl text-xs font-mono outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#E5B8BC] block mb-1 uppercase tracking-wider">
                  Studio Address
                </label>
                <input
                  type="text"
                  value={cmsData.general?.address || '[NEW ADDRESS]'}
                  onChange={(e) => {
                    const updated = { ...cmsData, general: { ...cmsData.general, address: e.target.value } };
                    setCmsData(updated);
                  }}
                  className="w-full bg-black/40 border border-white/20 text-white p-3 rounded-2xl text-xs outline-none"
                />
              </div>
            </div>

            <button
              onClick={() => handleSaveFullCMS()}
              className="px-6 py-3 rounded-full bg-[#E5B8BC] text-[#5A1C22] font-bold text-xs uppercase tracking-wider shadow-lg"
            >
              Save Settings
            </button>
          </div>
        )}

        {/* ================= MODAL FOR ADD / EDIT ITEM ================= */}
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="relative w-full max-w-xl bg-[#FBF0ED] text-[#5A1C22] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#5A1C22]/30 max-h-[90vh] overflow-y-auto">
              <button onClick={() => setActiveModal(null)} className="absolute top-6 right-6 p-2 rounded-full bg-[#5A1C22] text-[#FBF0ED]">
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-serif text-2xl font-bold text-[#5A1C22] mb-4 uppercase">Add / Edit Content</h3>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-[#5A1C22] block mb-1">Title *</label>
                  <input
                    type="text"
                    value={modalFormData.title || ''}
                    onChange={(e) => setModalFormData({ ...modalFormData, title: e.target.value })}
                    className="w-full bg-white border border-[#E8D2CC] p-3 rounded-xl text-sm outline-none text-[#5A1C22]"
                  />
                </div>

                {activeModal === 'portfolio' && (
                  <>
                    <div>
                      <label className="text-xs font-bold text-[#5A1C22] block mb-1">Description</label>
                      <input
                        type="text"
                        value={modalFormData.description || ''}
                        onChange={(e) => setModalFormData({ ...modalFormData, description: e.target.value })}
                        className="w-full bg-white border border-[#E8D2CC] p-3 rounded-xl text-xs outline-none text-[#5A1C22]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-[#5A1C22] block mb-1">Upload Artwork Image</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileRead(e.target.files[0], (dataUrl) => setModalFormData({ ...modalFormData, image: dataUrl }))}
                        className="text-xs text-[#5A1C22] mb-2 cursor-pointer"
                      />
                      <input
                        type="text"
                        placeholder="Path / URL"
                        value={modalFormData.image || ''}
                        onChange={(e) => setModalFormData({ ...modalFormData, image: e.target.value })}
                        className="w-full bg-white border border-[#E8D2CC] p-3 rounded-xl text-xs outline-none text-[#5A1C22]"
                      />
                    </div>
                  </>
                )}

                {activeModal === 'reel' && (
                  <>
                    <div>
                      <label className="text-xs font-bold text-[#5A1C22] block mb-1">Instagram Reel ID (e.g. Dbz69WRut12)</label>
                      <input
                        type="text"
                        value={modalFormData.reelId || ''}
                        onChange={(e) => {
                          const id = e.target.value.trim();
                          setModalFormData({ 
                            ...modalFormData, 
                            reelId: id,
                            url: `https://www.instagram.com/reel/${id}/`,
                            embedUrl: `https://www.instagram.com/reel/${id}/embed/`
                          });
                        }}
                        className="w-full bg-white border border-[#E8D2CC] p-3 rounded-xl text-xs outline-none text-[#5A1C22]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-[#5A1C22] block mb-1">Caption</label>
                      <input
                        type="text"
                        value={modalFormData.caption || ''}
                        onChange={(e) => setModalFormData({ ...modalFormData, caption: e.target.value })}
                        className="w-full bg-white border border-[#E8D2CC] p-3 rounded-xl text-xs outline-none text-[#5A1C22]"
                      />
                    </div>
                  </>
                )}

                {activeModal === 'transformation' && (
                  <>
                    <div>
                      <label className="text-xs font-bold text-[#5A1C22] block mb-1">Before Image</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileRead(e.target.files[0], (dataUrl) => setModalFormData({ ...modalFormData, beforeImage: dataUrl }))}
                        className="text-xs text-[#5A1C22] mb-1 cursor-pointer"
                      />
                      <input
                        type="text"
                        placeholder="Before Image Path"
                        value={modalFormData.beforeImage || ''}
                        onChange={(e) => setModalFormData({ ...modalFormData, beforeImage: e.target.value })}
                        className="w-full bg-white border border-[#E8D2CC] p-3 rounded-xl text-xs outline-none text-[#5A1C22]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-[#5A1C22] block mb-1">After Image</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileRead(e.target.files[0], (dataUrl) => setModalFormData({ ...modalFormData, afterImage: dataUrl }))}
                        className="text-xs text-[#5A1C22] mb-1 cursor-pointer"
                      />
                      <input
                        type="text"
                        placeholder="After Image Path"
                        value={modalFormData.afterImage || ''}
                        onChange={(e) => setModalFormData({ ...modalFormData, afterImage: e.target.value })}
                        className="w-full bg-white border border-[#E8D2CC] p-3 rounded-xl text-xs outline-none text-[#5A1C22]"
                      />
                    </div>
                  </>
                )}

                {activeModal === 'service' && (
                  <>
                    <div>
                      <label className="text-xs font-bold text-[#5A1C22] block mb-1">Category</label>
                      <select
                        value={modalFormData.category || 'cuts'}
                        onChange={(e) => setModalFormData({ ...modalFormData, category: e.target.value })}
                        className="w-full bg-white border border-[#E8D2CC] p-3 rounded-xl text-xs outline-none text-[#5A1C22]"
                      >
                        <option value="cuts">Signature Curl Cuts</option>
                        <option value="treatments">Hydration & Scalp Detox</option>
                        <option value="color">Pintura & Curl Color</option>
                        <option value="event">Bridal & Event Styling</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-[#5A1C22] block mb-1">Duration (e.g. 90 min)</label>
                      <input
                        type="text"
                        value={modalFormData.duration || ''}
                        onChange={(e) => setModalFormData({ ...modalFormData, duration: e.target.value })}
                        className="w-full bg-white border border-[#E8D2CC] p-3 rounded-xl text-xs outline-none text-[#5A1C22]"
                      />
                    </div>
                  </>
                )}

                <div className="pt-4 flex items-center justify-end gap-3">
                  <button onClick={() => setActiveModal(null)} className="px-5 py-2.5 rounded-full bg-white text-[#5A1C22] font-semibold text-xs border">
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      if (!modalFormData.title) return alert('Title is required');
                      const key = activeModal === 'portfolio' ? 'portfolio' : activeModal === 'reel' ? 'reels' : activeModal === 'transformation' ? 'transformations' : 'services';
                      const list = cmsData[key] || [];
                      const newItem = { id: modalFormData.id || `${activeModal}-${Date.now()}`, ...modalFormData, enabled: true };
                      const updatedList = [...list, newItem];
                      handleSaveFullCMS({ ...cmsData, [key]: updatedList });
                      setActiveModal(null);
                    }}
                    className="px-7 py-2.5 rounded-full bg-[#5A1C22] text-[#FBF0ED] font-bold text-xs uppercase shadow-lg"
                  >
                    Save Item
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
