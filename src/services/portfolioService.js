// Portfolio CMS API & Storage Service
const API_URL = '/api/portfolio';
const STORAGE_KEY = 'aesthera_cms_portfolio_v1';

const defaultSeedItems = [
  {
    id: "ref-01",
    title: "Artist Work Reference 01",
    description: "Signature dry sculpting and natural volume enhancement",
    image: "/assets/artist/artist-reference-01.png",
    fallbackImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    order: 1,
    enabled: true
  },
  {
    id: "ref-02",
    title: "Artist Work Reference 02",
    description: "Moisture-lock hydration and crown shape definition",
    image: "/assets/artist/artist-reference-02.png",
    fallbackImage: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
    order: 2,
    enabled: true
  },
  {
    id: "ref-03",
    title: "Artist Work Reference 03",
    description: "Botanical steam therapy finish enhancing natural shine and spring",
    image: "/assets/artist/artist-reference-03.png",
    fallbackImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    order: 3,
    enabled: true
  },
  {
    id: "ref-04",
    title: "Artist Work Reference 04",
    description: "Custom botanical gloss and texture sculpting",
    image: "/assets/artist/artist-reference-04.png",
    fallbackImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    order: 4,
    enabled: true
  }
];

const listeners = new Set();

export const subscribePortfolio = (callback) => {
  listeners.add(callback);
  return () => listeners.delete(callback);
};

const notifyListeners = (data) => {
  listeners.forEach(cb => cb(data));
};

export const getPortfolioItems = async () => {
  try {
    const res = await fetch(API_URL);
    if (res.ok) {
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        console.warn('API returned non-JSON:', text);
        throw new Error('API returned invalid JSON');
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      notifyListeners(data);
      return data;
    }
  } catch (e) {
    console.warn('CMS API offline or error, loading from local cache:', e);
  }

  // Fallback to localStorage or default seed
  const cached = localStorage.getItem(STORAGE_KEY);
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      notifyListeners(parsed);
      return parsed;
    } catch {}
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSeedItems));
  notifyListeners(defaultSeedItems);
  return defaultSeedItems;
};

export const addPortfolioItem = async (newItemData) => {
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItemData)
    });
    if (res.ok) {
      return await getPortfolioItems();
    }
  } catch (e) {
    console.warn('API error, saving locally:', e);
  }

  // Local fallback
  const current = await getPortfolioItems();
  const item = {
    id: `item-${Date.now()}`,
    title: newItemData.title || 'New Artist Work',
    description: newItemData.description || '',
    image: newItemData.image || '/assets/artist/artist-reference-01.png',
    order: current.length + 1,
    enabled: newItemData.enabled !== undefined ? newItemData.enabled : true
  };
  const updated = [...current, item].sort((a, b) => a.order - b.order);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  notifyListeners(updated);
  return updated;
};

export const updatePortfolioItem = async (id, updateData) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updateData)
    });
    if (res.ok) {
      return await getPortfolioItems();
    }
  } catch (e) {
    console.warn('API error, updating locally:', e);
  }

  const current = await getPortfolioItems();
  const updated = current.map(item => {
    if (item.id === id) {
      return { ...item, ...updateData };
    }
    return item;
  }).sort((a, b) => a.order - b.order);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  notifyListeners(updated);
  return updated;
};

export const deletePortfolioItem = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
    if (res.ok) {
      return await getPortfolioItems();
    }
  } catch (e) {
    console.warn('API error, deleting locally:', e);
  }

  const current = await getPortfolioItems();
  const updated = current.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  notifyListeners(updated);
  return updated;
};

export const reorderPortfolioItems = async (orderedIds) => {
  try {
    const res = await fetch(`${API_URL}/reorder`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: orderedIds })
    });
    if (res.ok) {
      return await getPortfolioItems();
    }
  } catch (e) {
    console.warn('API error, reordering locally:', e);
  }

  const current = await getPortfolioItems();
  const updated = current.map(item => {
    const newIdx = orderedIds.indexOf(item.id);
    if (newIdx !== -1) {
      return { ...item, order: newIdx + 1 };
    }
    return item;
  }).sort((a, b) => a.order - b.order);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  notifyListeners(updated);
  return updated;
};
