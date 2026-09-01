#!/bin/bash
sed -i.bak "s/const data = await res.json();/const text = await res.text(); try { const data = JSON.parse(text); localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); notifyListeners(data); return data; } catch(err) { console.warn('API returned non-JSON:', text); throw new Error('API returned invalid JSON'); }/g" src/services/portfolioService.js
