import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  Plus,
  Send,
  Copy,
  Check,
  RotateCcw,
  ShoppingCart,
  Trash2,
  X,
  Fish,
  Leaf,
  UtensilsCrossed,
  Beer,
  Package,
  Sparkles,
  Settings,
  MessageCircle,
  Receipt,
  Volume2,
  VolumeX,
  BarChart3,
  Store,
  ClipboardList,
  Cloud,
  CloudUpload,
  CloudDownload,
  Save,
  History,
  CheckCircle2,
  Download,
  Share2,
  RefreshCw,
  Smartphone
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';

const STORAGE_KEY = 'bebe_cangrejo_compras_v1';
const SETTINGS_KEY = 'bebe_cangrejo_settings_v1';
const HISTORY_KEY = 'bebe_cangrejo_history_v1';
const ENV_SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://rcvlrkhazftdtuwhbgep.supabase.co';
const ENV_SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_-EJjdpXHgi6DiOpHPlKkCg_Q-M3uw1e';

const CATEGORIES = [
  { id: 'pesquero', label: 'Pesquero', fullLabel: 'Pescados y Mariscos', emoji: '🐟', icon: Fish, barColor: '#0284c7' },
  { id: 'verduras', label: 'Verduras', fullLabel: 'Verduras, Hierbas y Tubérculos', emoji: '🍋', icon: Leaf, barColor: '#059669' },
  { id: 'abarrotes', label: 'Abarrotes', fullLabel: 'Abarrotes, Condimentos y Salsas', emoji: '🧂', icon: UtensilsCrossed, barColor: '#d97706' },
  { id: 'bebidas', label: 'Bebidas', fullLabel: 'Bebidas y Cervezas', emoji: '🍺', icon: Beer, barColor: '#ea580c' },
  { id: 'descartables', label: 'Descartables', fullLabel: 'Descartables y Delivery', emoji: '🥡', icon: Package, barColor: '#4f46e5' },
  { id: 'limpieza', label: 'Limpieza', fullLabel: 'Limpieza, Higiene y Local', emoji: '🧼', icon: Sparkles, barColor: '#0d9488' }
];

const INITIAL_ITEMS = [
  // 1. Pescados y Mariscos
  { id: 'p1', category: 'pesquero', name: 'Filete de pescado del día (ceviche)', unit: 'kg' },
  { id: 'p2', category: 'pesquero', name: 'Espinazo y cabezas (chilcano / fondo)', unit: 'kg' },
  { id: 'p3', category: 'pesquero', name: 'Recortes de pescado (leche de tigre)', unit: 'kg' },
  { id: 'p4', category: 'pesquero', name: 'Pota (chicharrón / arroz / mixto)', unit: 'kg' },
  { id: 'p5', category: 'pesquero', name: 'Langostinos', unit: 'kg' },
  { id: 'p6', category: 'pesquero', name: 'Calamar / anillas', unit: 'kg' },
  { id: 'p7', category: 'pesquero', name: 'Pulpo', unit: 'kg' },
  { id: 'p8', category: 'pesquero', name: 'Choros', unit: 'doc' },
  { id: 'p9', category: 'pesquero', name: 'Conchas negras', unit: 'doc' },
  { id: 'p10', category: 'pesquero', name: 'Conchas de abanico', unit: 'doc' },
  { id: 'p11', category: 'pesquero', name: 'Caracol', unit: 'kg' },
  { id: 'p12', category: 'pesquero', name: 'Mixtura de mariscos', unit: 'kg' },
  { id: 'p13', category: 'pesquero', name: 'Pescado entero (sudado / frito)', unit: 'kg' },
  { id: 'p14', category: 'pesquero', name: 'Cangrejo / jaiba (parihuela)', unit: 'doc' },
  { id: 'p15', category: 'pesquero', name: 'Camarones (chupe)', unit: 'kg' },
  { id: 'p16', category: 'pesquero', name: 'Filete de pollo (chaufa / chicharrón)', unit: 'kg' },
  { id: 'p17', category: 'pesquero', name: 'Hielo en escamas o cubos', unit: 'bolsa' },

  // 2. Verduras, Hierbas y Tubérculos
  { id: 'v1', category: 'verduras', name: 'Limón sutil', unit: 'malla/kg' },
  { id: 'v2', category: 'verduras', name: 'Cebolla roja', unit: 'kg' },
  { id: 'v3', category: 'verduras', name: 'Ají limo (rojo / amarillo / verde)', unit: 'kg' },
  { id: 'v4', category: 'verduras', name: 'Ají amarillo fresco', unit: 'kg' },
  { id: 'v5', category: 'verduras', name: 'Rocoto', unit: 'unid' },
  { id: 'v6', category: 'verduras', name: 'Ají charapita', unit: 'bolsa' },
  { id: 'v7', category: 'verduras', name: 'Culantro', unit: 'atado' },
  { id: 'v8', category: 'verduras', name: 'Perejil', unit: 'atado' },
  { id: 'v9', category: 'verduras', name: 'Apio (leche de tigre / chilcano)', unit: 'atado' },
  { id: 'v10', category: 'verduras', name: 'Kion (jengibre)', unit: 'kg' },
  { id: 'v11', category: 'verduras', name: 'Ajo entero o pelado', unit: 'kg' },
  { id: 'v12', category: 'verduras', name: 'Huacatay (chupe)', unit: 'atado' },
  { id: 'v13', category: 'verduras', name: 'Lechuga (americana o crespa)', unit: 'unid' },
  { id: 'v14', category: 'verduras', name: 'Tomate italiano', unit: 'kg' },
  { id: 'v15', category: 'verduras', name: 'Cebolla china (chaufa)', unit: 'atado' },
  { id: 'v16', category: 'verduras', name: 'Pimiento rojo / verde', unit: 'kg' },
  { id: 'v17', category: 'verduras', name: 'Zanahoria', unit: 'kg' },
  { id: 'v18', category: 'verduras', name: 'Arverjitas (arroz con mariscos)', unit: 'kg' },
  { id: 'v19', category: 'verduras', name: 'Habas (chupe)', unit: 'kg' },
  { id: 'v20', category: 'verduras', name: 'Palta (causa / entradas)', unit: 'kg' },
  { id: 'v21', category: 'verduras', name: 'Holantao / frejolito chino', unit: 'bolsa' },
  { id: 'v22', category: 'verduras', name: 'Camote (amarillo o morado)', unit: 'kg' },
  { id: 'v23', category: 'verduras', name: 'Naranja (para camote glaseado)', unit: 'kg' },
  { id: 'v24', category: 'verduras', name: 'Choclo (mazorca o desgranado)', unit: 'unid/kg' },
  { id: 'v25', category: 'verduras', name: 'Yuca', unit: 'kg' },
  { id: 'v26', category: 'verduras', name: 'Papa blanca / amarilla', unit: 'kg' },
  { id: 'v27', category: 'verduras', name: 'Papa para freír', unit: 'kg' },
  { id: 'v28', category: 'verduras', name: 'Yuyo (alga marina)', unit: 'bolsa' },
  { id: 'v29', category: 'verduras', name: 'Maíz morado', unit: 'kg' },
  { id: 'v30', category: 'verduras', name: 'Piña / manzana / membrillo (chicha)', unit: 'kg' },
  { id: 'v31', category: 'verduras', name: 'Maracuyá', unit: 'kg' },

  // 3. Abarrotes, Condimentos y Salsas
  { id: 'a1', category: 'abarrotes', name: 'Sal fina y sal gruesa', unit: 'bolsa' },
  { id: 'a2', category: 'abarrotes', name: 'Pimienta negra molida', unit: 'pqte' },
  { id: 'a3', category: 'abarrotes', name: 'Comino molido', unit: 'pqte' },
  { id: 'a4', category: 'abarrotes', name: 'Ajinomoto', unit: 'pqte' },
  { id: 'a5', category: 'abarrotes', name: 'Ajo molido', unit: 'pote' },
  { id: 'a6', category: 'abarrotes', name: 'Orégano seco', unit: 'pqte' },
  { id: 'a7', category: 'abarrotes', name: 'Canela entera y clavo de olor', unit: 'pqte' },
  { id: 'a8', category: 'abarrotes', name: 'Canela china (chaufa)', unit: 'pqte' },
  { id: 'a9', category: 'abarrotes', name: 'Achiote (arroz con mariscos)', unit: 'pqte' },
  { id: 'a10', category: 'abarrotes', name: 'Pasta de ají amarillo', unit: 'kg/pote' },
  { id: 'a11', category: 'abarrotes', name: 'Pasta de ají panca (especial)', unit: 'kg/pote' },
  { id: 'a12', category: 'abarrotes', name: 'Pasta de rocoto', unit: 'pote' },
  { id: 'a13', category: 'abarrotes', name: 'Salsa / pasta de tomate', unit: 'sobre/lata' },
  { id: 'a14', category: 'abarrotes', name: 'Caldo / cubito de pescado o mariscos', unit: 'caja' },
  { id: 'a15', category: 'abarrotes', name: 'Chicha de jora (sudado / arroz)', unit: 'botella' },
  { id: 'a16', category: 'abarrotes', name: 'Vino blanco seco', unit: 'botella' },
  { id: 'a17', category: 'abarrotes', name: 'Pisco (flambear chaufa / arroz)', unit: 'botella' },
  { id: 'a18', category: 'abarrotes', name: 'Vinagre blanco / tinto', unit: 'botella' },
  { id: 'a19', category: 'abarrotes', name: 'Sillao claro y oscuro', unit: 'botella' },
  { id: 'a20', category: 'abarrotes', name: 'Salsa de ostión', unit: 'botella' },
  { id: 'a21', category: 'abarrotes', name: 'Aceite de ajonjolí', unit: 'botella' },
  { id: 'a22', category: 'abarrotes', name: 'Aceite vegetal (frituras y cocina)', unit: 'galonera' },
  { id: 'a23', category: 'abarrotes', name: 'Mantequilla / margarina', unit: 'barra' },
  { id: 'a24', category: 'abarrotes', name: 'Arroz (arroz con mariscos / chaufa)', unit: 'kg/saco' },
  { id: 'a25', category: 'abarrotes', name: 'Harina sin preparar (apanado)', unit: 'kg' },
  { id: 'a26', category: 'abarrotes', name: 'Chuño / maicena', unit: 'kg' },
  { id: 'a27', category: 'abarrotes', name: 'Harina de maíz / polenta (crocante)', unit: 'kg' },
  { id: 'a28', category: 'abarrotes', name: 'Fideo canuto / cabello de ángel', unit: 'pqte' },
  { id: 'a29', category: 'abarrotes', name: 'Masa wantán (chaufa)', unit: 'pqte' },
  { id: 'a30', category: 'abarrotes', name: 'Maíz chulpi (cancha serrana)', unit: 'kg' },
  { id: 'a31', category: 'abarrotes', name: 'Chifles o plátano verde', unit: 'bolsa' },
  { id: 'a32', category: 'abarrotes', name: 'Zarandaja', unit: 'kg' },
  { id: 'a33', category: 'abarrotes', name: 'Azúcar rubia / blanca', unit: 'kg' },
  { id: 'a34', category: 'abarrotes', name: 'Huevos (apanado / tártara / chaufa)', unit: 'kg/jaba' },
  { id: 'a35', category: 'abarrotes', name: 'Huevos de codorniz', unit: 'bandeja' },
  { id: 'a36', category: 'abarrotes', name: 'Leche evaporada', unit: 'tarro' },
  { id: 'a37', category: 'abarrotes', name: 'Crema de leche (arroz con mariscos)', unit: 'caja' },
  { id: 'a38', category: 'abarrotes', name: 'Queso parmesano rallado', unit: 'sobre' },
  { id: 'a39', category: 'abarrotes', name: 'Queso fresco (chupe)', unit: 'molde' },
  { id: 'a40', category: 'abarrotes', name: 'Mayonesa', unit: 'balde/bolsa' },
  { id: 'a41', category: 'abarrotes', name: 'Mostaza', unit: 'doypack' },
  { id: 'a42', category: 'abarrotes', name: 'Kétchup', unit: 'doypack' },
  { id: 'a43', category: 'abarrotes', name: 'Alcaparras / pepinillos (tártara)', unit: 'frasco' },
  { id: 'a44', category: 'abarrotes', name: 'Aceitunas negras / botija (olivo)', unit: 'kg' },

  // 4. Bebidas
  { id: 'b1', category: 'bebidas', name: 'Cerveza Pilsen', unit: 'caja' },
  { id: 'b2', category: 'bebidas', name: 'Cerveza Cristal', unit: 'caja' },
  { id: 'b3', category: 'bebidas', name: 'Cerveza Cusqueña', unit: 'caja' },
  { id: 'b4', category: 'bebidas', name: 'Cerveza negra (parihuela / sudado)', unit: 'unid' },
  { id: 'b5', category: 'bebidas', name: 'Inca Kola (personal / 1.5L / 3L)', unit: 'pqte' },
  { id: 'b6', category: 'bebidas', name: 'Coca-Cola (personal / 1.5L / 3L)', unit: 'pqte' },
  { id: 'b7', category: 'bebidas', name: 'Agua mineral (con y sin gas)', unit: 'pqte' },

  // 5. Descartables y Delivery
  { id: 'd1', category: 'descartables', name: 'Táperes chicos (envases)', unit: 'ciento' },
  { id: 'd2', category: 'descartables', name: 'Táperes medianos', unit: 'ciento' },
  { id: 'd3', category: 'descartables', name: 'Táperes grandes (dúos / tríos)', unit: 'ciento' },
  { id: 'd4', category: 'descartables', name: 'Vasos con tapa (8, 12 y 16 oz)', unit: 'ciento' },
  { id: 'd5', category: 'descartables', name: 'Vasitos salseros con tapa (1 y 2 oz)', unit: 'ciento' },
  { id: 'd6', category: 'descartables', name: 'Bolsas camiseta (chica / med / grande)', unit: 'ciento' },
  { id: 'd7', category: 'descartables', name: 'Bolsas transparentes (cancha / chifles)', unit: 'ciento' },
  { id: 'd8', category: 'descartables', name: 'Bolsas para congelar / porcionar', unit: 'rollo' },
  { id: 'd9', category: 'descartables', name: 'Cubiertos descartables', unit: 'ciento' },
  { id: 'd10', category: 'descartables', name: 'Servilletas', unit: 'paquetón' },
  { id: 'd11', category: 'descartables', name: 'Papel toalla absorbente', unit: 'rollo' },
  { id: 'd12', category: 'descartables', name: 'Papel grasa / manteca (jalea)', unit: 'pqte' },
  { id: 'd13', category: 'descartables', name: 'Papel film transparente', unit: 'rollo' },
  { id: 'd14', category: 'descartables', name: 'Papel aluminio', unit: 'rollo' },
  { id: 'd15', category: 'descartables', name: 'Mondadientes', unit: 'caja' },
  { id: 'd16', category: 'descartables', name: 'Plumón indeleble (marcar pedidos)', unit: 'unid' },

  // 6. Limpieza, Higiene y Local
  { id: 'l1', category: 'limpieza', name: 'Lavavajillas líquido', unit: 'galón' },
  { id: 'l2', category: 'limpieza', name: 'Lejía / cloro', unit: 'galón' },
  { id: 'l3', category: 'limpieza', name: 'Desinfectante / pino', unit: 'galón' },
  { id: 'l4', category: 'limpieza', name: 'Esponjas y escobillas', unit: 'pqte' },
  { id: 'l5', category: 'limpieza', name: 'Paños absorbentes / secadores', unit: 'pqte' },
  { id: 'l6', category: 'limpieza', name: 'Bolsas de basura grandes negras', unit: 'rollo' },
  { id: 'l7', category: 'limpieza', name: 'Jabón líquido', unit: 'frasco' },
  { id: 'l8', category: 'limpieza', name: 'Alcohol en gel', unit: 'frasco' },
  { id: 'l9', category: 'limpieza', name: 'Papel higiénico', unit: 'pqte' },
  { id: 'l10', category: 'limpieza', name: 'Guantes descartables', unit: 'caja' },
  { id: 'l11', category: 'limpieza', name: 'Cofias / gorros de cocina', unit: 'pqte' },
  { id: 'l12', category: 'limpieza', name: 'Balón de gas (10 kg o 45 kg)', unit: 'balón' },
  { id: 'l13', category: 'limpieza', name: 'Fósforos / encendedor', unit: 'unid' }
].map(item => ({
  ...item,
  status: 'none',
  qty: '',
  price: '',
  note: '',
  custom: false
}));

function formatCurrency(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return '0.00';
  return num.toFixed(2);
}

function getTodayLabel() {
  try {
    return new Date().toLocaleDateString('es-PE', {
      weekday: 'long',
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return 'Hoy';
  }
}

export default function App() {
  const audioCtxRef = useRef(null);

  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_ITEMS;
  });

  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // fallback
    }
    return [];
  });

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      if (saved) return {
        whatsappNumber: '51943534956',
        chooseChatInWhatsApp: false,
        soundEnabled: true,
        supabaseUrl: '',
        supabaseKey: '',
        ...JSON.parse(saved)
      };
    } catch {
      // ignore
    }
    return {
      whatsappNumber: '51943534956',
      chooseChatInWhatsApp: false,
      soundEnabled: true,
      supabaseUrl: '',
      supabaseKey: ''
    };
  });

  const [activeTab, setActiveTab] = useState('lista'); // 'lista' | 'mercado' | 'resumen'
  const [activeCategory, setActiveCategory] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showWaModal, setShowWaModal] = useState(false);
  const [waMode, setWaMode] = useState('lista');
  const [showResetModal, setShowResetModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [copied, setCopied] = useState(false);
  const [syncBusy, setSyncBusy] = useState(false);
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'saving' | 'synced' | 'error'
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [showInstallBanner, setShowInstallBanner] = useState(true);
  const [showIosModal, setShowIosModal] = useState(false);
  const skipNextAutoPushRef = useRef(true);
  const hasLoadedCloudRef = useRef(false);

  // Add item form state
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('pesquero');
  const [newUnit, setNewUnit] = useState('kg');
  const [newStatus, setNewStatus] = useState('falta');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // ignore
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  // Synthesized crisp UI sound effects via Web Audio API (zero external audio files)
  const playSound = (type) => {
    if (!settings.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const now = ctx.currentTime;

      const beep = (freq, startOffset, duration, wave = 'sine', peakGain = 0.14) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + startOffset);
        gain.gain.setValueAtTime(0.0001, now + startOffset);
        gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration + 0.02);
      };

      if (type === 'comprado') {
        // Satisfying upward chime
        beep(587.33, 0, 0.11, 'triangle', 0.16);
        beep(880, 0.06, 0.14, 'triangle', 0.16);
        beep(1174.66, 0.12, 0.22, 'sine', 0.14);
      } else if (type === 'falta') {
        // Quick alert pop
        beep(440, 0, 0.08, 'sine', 0.12);
        beep(554.37, 0.055, 0.09, 'sine', 0.12);
      } else if (type === 'sobra') {
        // Soft neutral tap
        beep(349.23, 0, 0.08, 'sine', 0.1);
      } else if (type === 'add') {
        beep(523.25, 0, 0.09, 'triangle', 0.13);
        beep(783.99, 0.07, 0.15, 'triangle', 0.13);
      } else if (type === 'send') {
        // Celebratory triad
        beep(523.25, 0, 0.12, 'triangle', 0.14);
        beep(659.25, 0.07, 0.12, 'triangle', 0.14);
        beep(783.99, 0.14, 0.15, 'triangle', 0.14);
        beep(1046.5, 0.21, 0.28, 'sine', 0.15);
      } else if (type === 'reset') {
        beep(420, 0, 0.09, 'sine', 0.1);
        beep(290, 0.07, 0.13, 'sine', 0.1);
      } else {
        beep(392, 0, 0.06, 'sine', 0.08);
      }
    } catch {
      // audio blocked or unavailable
    }
  };

  const showToastMessage = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast(prev => (prev === msg ? null : prev));
    }, 2600);
  };

  const stats = useMemo(() => {
    let falta = 0;
    let sobra = 0;
    let comprado = 0;
    let totalSpent = 0;
    const byCategoryFalta = {};
    const spentByCategory = {};

    for (const cat of CATEGORIES) {
      spentByCategory[cat.id] = 0;
    }

    for (const item of items) {
      if (item.status === 'falta') {
        falta++;
        byCategoryFalta[item.category] = (byCategoryFalta[item.category] || 0) + 1;
      } else if (item.status === 'sobra') {
        sobra++;
      } else if (item.status === 'comprado') {
        comprado++;
      }
      const p = parseFloat(String(item.price).replace(',', '.'));
      if (Number.isFinite(p) && p > 0) {
        totalSpent += p;
        spentByCategory[item.category] = (spentByCategory[item.category] || 0) + p;
      }
    }

    const activeTotal = falta + comprado;
    const progressPct = activeTotal > 0 ? Math.round((comprado / activeTotal) * 100) : 0;

    const chartData = CATEGORIES.map(cat => ({
      name: cat.label,
      emoji: cat.emoji,
      gasto: Number((spentByCategory[cat.id] || 0).toFixed(2)),
      color: cat.barColor
    }));

    return { falta, sobra, comprado, totalSpent, byCategoryFalta, activeTotal, progressPct, chartData };
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter(item => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (q && !item.name.toLowerCase().includes(q) && !(item.note || '').toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [items, activeCategory, statusFilter, searchQuery]);

  const groupedItems = useMemo(() => {
    const groups = [];
    for (const cat of CATEGORIES) {
      const catItems = filteredItems.filter(i => i.category === cat.id);
      if (catItems.length > 0) {
        groups.push({ ...cat, items: catItems });
      }
    }
    return groups;
  }, [filteredItems]);

  const marketItems = useMemo(() => {
    const pending = items.filter(i => i.status === 'falta');
    const done = items.filter(i => i.status === 'comprado');
    return { pending, done };
  }, [items]);

  const updateItem = (id, patch) => {
    setItems(prev => prev.map(item => (item.id === id ? { ...item, ...patch } : item)));
  };

  const toggleStatus = (id, targetStatus) => {
    setItems(prev =>
      prev.map(item => {
        if (item.id !== id) return item;
        const nextStatus = item.status === targetStatus ? 'none' : targetStatus;
        playSound(nextStatus === 'none' ? 'click' : nextStatus);
        return { ...item, status: nextStatus };
      })
    );
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    const created = {
      id: 'custom_' + Date.now(),
      category: newCategory,
      name: trimmed,
      unit: newUnit.trim() || 'unid',
      status: newStatus,
      qty: '',
      price: '',
      note: '',
      custom: true
    };
    setItems(prev => [created, ...prev]);
    setNewName('');
    setNewUnit('kg');
    setShowAddModal(false);
    playSound('add');
    showToastMessage(`"${trimmed}" agregado a la lista`);
  };

  const handleDeleteCustom = (id, name) => {
    setItems(prev => prev.filter(item => item.id !== id));
    playSound('reset');
    showToastMessage(`"${name}" eliminado`);
  };

  const handleSaveToHistory = () => {
    const comprados = items.filter(
      i => i.status === 'comprado' || parseFloat(String(i.price).replace(',', '.')) > 0
    );
    if (comprados.length === 0) {
      showToastMessage('Marca compras o ingresa precios antes de guardar');
      return;
    }
    const entry = {
      id: 'hist_' + Date.now(),
      date: getTodayLabel(),
      total: Number(stats.totalSpent.toFixed(2)),
      count: comprados.length,
      items: comprados.map(i => ({
        name: i.name,
        qty: i.qty,
        price: parseFloat(String(i.price).replace(',', '.')) || 0,
        category: i.category
      }))
    };
    setHistory(prev => [entry, ...prev].slice(0, 30));
    playSound('send');
    showToastMessage('Jornada guardada en el historial');
  };

  const handleDeleteHistory = (id) => {
    setHistory(prev => prev.filter(h => h.id !== id));
    playSound('reset');
    showToastMessage('Registro eliminado del historial');
  };

  const handleReset = (keepSobra) => {
    setItems(prev =>
      prev.map(item => {
        if (keepSobra && item.status === 'sobra') {
          return { ...item, price: '' };
        }
        return { ...item, status: 'none', qty: '', price: '', note: '' };
      })
    );
    setShowResetModal(false);
    playSound('reset');
    showToastMessage(keepSobra ? 'Lista reiniciada (se mantuvo lo que sobra)' : 'Lista reiniciada para nueva jornada');
  };

  // PWA Install detection (Android/Chrome native prompt + iOS Safari guide)
  useEffect(() => {
    try {
      const standalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true;
      setIsStandalone(standalone);
      const ua = window.navigator.userAgent || '';
      setIsIos(/iPad|iPhone|iPod/.test(ua) && !window.MSStream);

      const onBeforeInstall = (e) => {
        e.preventDefault();
        setDeferredPrompt(e);
        setShowInstallBanner(true);
      };
      const onInstalled = () => {
        setIsStandalone(true);
        setDeferredPrompt(null);
        setShowInstallBanner(false);
        showToastMessage('App instalada en tu pantalla de inicio');
      };
      window.addEventListener('beforeinstallprompt', onBeforeInstall);
      window.addEventListener('appinstalled', onInstalled);
      return () => {
        window.removeEventListener('beforeinstallprompt', onBeforeInstall);
        window.removeEventListener('appinstalled', onInstalled);
      };
    } catch {
      // ignore
    }
  }, []);

  const handleInstallApp = async () => {
    playSound('add');
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          setShowInstallBanner(false);
        }
        setDeferredPrompt(null);
      } catch {
        setShowIosModal(true);
      }
    } else {
      setShowIosModal(true);
    }
  };

  const handleShareAppLink = async () => {
    playSound('click');
    const shareData = {
      title: 'Cevichería Bebé Cangrejo — Sistema de Compras',
      text: 'Lista compartida de compras diarias de Cevichería Bebé Cangrejo 🦀📋',
      url: window.location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch {
      // user cancelled or unsupported
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(window.location.href);
      } else {
        const ta = document.createElement('textarea');
        ta.value = window.location.href;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToastMessage('Link copiado para compartir por WhatsApp');
    } catch {
      showToastMessage('Copia el link desde la barra del navegador');
    }
  };

  // Optional Supabase Cloud Sync (Vercel env vars OR Settings panel)
  const effectiveSupabaseUrl = (settings.supabaseUrl || ENV_SUPABASE_URL || '').trim();
  const effectiveSupabaseKey = (settings.supabaseKey || ENV_SUPABASE_KEY || '').trim();
  const hasSupabaseConfig = Boolean(
    effectiveSupabaseUrl.startsWith('https://') &&
    effectiveSupabaseKey.length > 10
  );

  const pushToSupabase = async (silent = false) => {
    if (!hasSupabaseConfig) {
      if (!silent) showToastMessage('Configura tu URL y Anon Key de Supabase primero');
      return;
    }
    setSyncBusy(true);
    setSyncStatus('saving');
    try {
      const baseUrl = effectiveSupabaseUrl.replace(/\/+$/, '');
      const res = await fetch(`${baseUrl}/rest/v1/compras_estado`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: effectiveSupabaseKey,
          ...(effectiveSupabaseKey.startsWith('eyJ') ? { Authorization: `Bearer ${effectiveSupabaseKey}` } : {}),
          Prefer: 'resolution=merge-duplicates'
        },
        body: JSON.stringify({
          id: 'principal',
          items_json: items,
          history_json: history,
          updated_at: new Date().toISOString()
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSyncStatus('synced');
      if (!silent) {
        playSound('send');
        showToastMessage('Sincronizado con Supabase en la nube');
      }
    } catch {
      setSyncStatus('error');
      if (!silent) showToastMessage('No se pudo conectar a Supabase. Revisa tu URL/Key y la tabla SQL.');
    } finally {
      setSyncBusy(false);
    }
  };

  const pullFromSupabase = async (silent = false) => {
    if (!hasSupabaseConfig) {
      if (!silent) showToastMessage('Configura tu URL y Anon Key de Supabase primero');
      return;
    }
    setSyncBusy(true);
    try {
      const baseUrl = effectiveSupabaseUrl.replace(/\/+$/, '');
      const res = await fetch(`${baseUrl}/rest/v1/compras_estado?id=eq.principal&select=*`, {
        headers: {
          apikey: effectiveSupabaseKey,
          ...(effectiveSupabaseKey.startsWith('eyJ') ? { Authorization: `Bearer ${effectiveSupabaseKey}` } : {})
        }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      if (Array.isArray(rows) && rows.length > 0) {
        skipNextAutoPushRef.current = true;
        if (Array.isArray(rows[0].items_json) && rows[0].items_json.length > 0) {
          setItems(rows[0].items_json);
        }
        if (Array.isArray(rows[0].history_json)) {
          setHistory(rows[0].history_json);
        }
        setSyncStatus('synced');
        if (!silent) {
          playSound('comprado');
          showToastMessage('Lista actualizada desde la nube');
        }
      } else {
        setSyncStatus('synced');
        if (!silent) showToastMessage('No hay datos guardados aún en Supabase');
      }
      hasLoadedCloudRef.current = true;
    } catch {
      setSyncStatus('error');
      if (!silent) showToastMessage('Error al leer desde Supabase. Verifica tus credenciales.');
    } finally {
      setSyncBusy(false);
    }
  };

  const handleSupabasePush = () => pushToSupabase(false);
  const handleSupabasePull = () => pullFromSupabase(false);

  // Auto-load & periodic live refresh when Supabase is active (multi-user mode)
  useEffect(() => {
    if (!hasSupabaseConfig) return;
    pullFromSupabase(true);
    const interval = setInterval(() => {
      pullFromSupabase(true);
    }, 10000);
    const onFocus = () => pullFromSupabase(true);
    window.addEventListener('focus', onFocus);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
    };
  }, [hasSupabaseConfig, effectiveSupabaseUrl, effectiveSupabaseKey]);

  // Debounced auto-save to Supabase when any user edits the list
  useEffect(() => {
    if (!hasSupabaseConfig || !hasLoadedCloudRef.current) return;
    if (skipNextAutoPushRef.current) {
      skipNextAutoPushRef.current = false;
      return;
    }
    const timer = setTimeout(() => {
      pushToSupabase(true);
    }, 900);
    return () => clearTimeout(timer);
  }, [items, history]);

  const buildWhatsAppMessage = (mode) => {
    const fecha = getTodayLabel();
    const lines = [];

    if (mode === 'lista') {
      lines.push(`🦀 *CEVICHERÍA BEBÉ CANGREJO*`);
      lines.push(`📋 *LISTA DE COMPRAS* — ${fecha}`);
      lines.push('');

      const faltantes = items.filter(i => i.status === 'falta');
      if (faltantes.length === 0) {
        lines.push('✅ No hay productos marcados como "Falta".');
      } else {
        lines.push(`🔴 *FALTA COMPRAR (${faltantes.length}):*`);
        for (const cat of CATEGORIES) {
          const catList = faltantes.filter(i => i.category === cat.id);
          if (catList.length === 0) continue;
          lines.push('');
          lines.push(`${cat.emoji} *${cat.fullLabel}*`);
          for (const it of catList) {
            const qtyTxt = it.qty ? ` — ${it.qty}` : '';
            const noteTxt = it.note ? ` (${it.note})` : '';
            lines.push(`⬜ ${it.name}${qtyTxt}${noteTxt}`);
          }
        }
      }

      const sobrantes = items.filter(i => i.status === 'sobra');
      if (sobrantes.length > 0) {
        lines.push('');
        lines.push(`🔵 *YA HAY / SOBRA EN LOCAL (${sobrantes.length}) — NO COMPRAR:*`);
        for (const it of sobrantes) {
          const noteTxt = it.note ? ` (${it.note})` : '';
          lines.push(`• ${it.name}${noteTxt}`);
        }
      }
    } else {
      lines.push(`🦀 *CEVICHERÍA BEBÉ CANGREJO*`);
      lines.push(`🧾 *CIERRE DE COMPRAS* — ${fecha}`);
      lines.push('');

      const comprados = items.filter(
        i => i.status === 'comprado' || parseFloat(String(i.price).replace(',', '.')) > 0
      );
      let grandTotal = 0;

      if (comprados.length === 0) {
        lines.push('Aún no hay productos marcados como comprados ni precios registrados.');
      } else {
        for (const cat of CATEGORIES) {
          const catList = comprados.filter(i => i.category === cat.id);
          if (catList.length === 0) continue;
          let catSub = 0;
          lines.push(`${cat.emoji} *${cat.fullLabel}*`);
          for (const it of catList) {
            const p = parseFloat(String(it.price).replace(',', '.'));
            const hasPrice = Number.isFinite(p) && p > 0;
            if (hasPrice) {
              catSub += p;
              grandTotal += p;
            }
            const qtyTxt = it.qty ? ` (${it.qty})` : '';
            const priceTxt = hasPrice ? ` — *S/ ${formatCurrency(p)}*` : ' — (sin precio)';
            lines.push(`✅ ${it.name}${qtyTxt}${priceTxt}`);
          }
          if (catSub > 0) {
            lines.push(`   _Subtotal: S/ ${formatCurrency(catSub)}_`);
          }
          lines.push('');
        }
        lines.push(`💰 *TOTAL GASTADO: S/ ${formatCurrency(grandTotal)}*`);
      }

      const pendientes = items.filter(i => i.status === 'falta');
      if (pendientes.length > 0) {
        lines.push('');
        lines.push(`⚠️ *QUEDÓ PENDIENTE (${pendientes.length}):*`);
        for (const it of pendientes) {
          const qtyTxt = it.qty ? ` (${it.qty})` : '';
          lines.push(`• ${it.name}${qtyTxt}`);
        }
      }
    }

    return lines.join('\n');
  };

  const whatsappPreviewText = useMemo(() => buildWhatsAppMessage(waMode), [items, waMode]);

  const handleSendWhatsApp = () => {
    playSound('send');
    const encoded = encodeURIComponent(whatsappPreviewText);
    const cleanNum = (settings.whatsappNumber || '').replace(/\D/g, '');
    const url =
      settings.chooseChatInWhatsApp || !cleanNum
        ? `https://wa.me/?text=${encoded}`
        : `https://wa.me/${cleanNum}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToastMessage('Abriendo WhatsApp...');
  };

  const handleCopyText = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(whatsappPreviewText);
      } else {
        throw new Error('fallback');
      }
    } catch {
      const ta = document.createElement('textarea');
      ta.value = whatsappPreviewText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    playSound('comprado');
    setCopied(true);
    showToastMessage('Texto copiado al portapapeles');
    setTimeout(() => setCopied(false), 2000);
  };

  const openWhatsAppPreview = (mode) => {
    playSound('click');
    setWaMode(mode);
    setShowWaModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-28 font-sans">
      {/* Premium Ocean-Navy Header */}
      <header className="bg-gradient-to-br from-[#081D2C] via-[#0B2538] to-[#123B54] text-white shadow-lg sticky top-0 z-30">
        <div className="max-w-3xl mx-auto px-4 pt-3 pb-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF7A52] to-[#E85226] flex items-center justify-center text-xl shadow-md shrink-0">
                🦀
              </div>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-lg font-extrabold tracking-tight leading-tight truncate">
                  CEVICHERÍA <span className="text-[#FF7A52]">BEBÉ CANGREJO</span>
                </h1>
                <p className="text-[11px] text-sky-200/85 truncate flex items-center gap-1.5">
                  <span>{getTodayLabel()}</span>
                  {hasSupabaseConfig && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold">
                      <Cloud className="w-2.5 h-2.5" /> Nube
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const next = !settings.soundEnabled;
                  setSettings(prev => ({ ...prev, soundEnabled: next }));
                  if (next) {
                    setTimeout(() => playSound('comprado'), 30);
                  }
                }}
                title={settings.soundEnabled ? 'Silenciar sonidos' : 'Activar sonidos'}
                className={`p-2 rounded-xl transition cursor-pointer ${
                  settings.soundEnabled
                    ? 'bg-white/15 text-amber-300 hover:bg-white/25'
                    : 'bg-white/5 text-slate-400 hover:bg-white/15'
                }`}
              >
                {settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              {hasSupabaseConfig && (
                <button
                  type="button"
                  onClick={handleSupabasePull}
                  title="Actualizar lista compartida"
                  className="p-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 transition cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${syncBusy ? 'animate-spin' : ''}`} />
                </button>
              )}

              <button
                type="button"
                onClick={handleShareAppLink}
                title="Compartir link de la app"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-100 transition cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-1 bg-[#F0643B] hover:bg-[#dc532c] text-white text-xs font-bold px-2.5 sm:px-3 py-2 rounded-xl shadow-sm transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Insumo</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSettingsModal(true)}
                title="WhatsApp y Supabase"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-100 transition cursor-pointer"
              >
                <Settings className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setShowResetModal(true)}
                title="Reiniciar jornada"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-100 transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Live Progress Bar */}
          <div className="mt-3 bg-white/10 rounded-xl p-2.5 border border-white/10">
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="text-sky-100 font-medium">
                Avance de compra:{' '}
                <strong className="text-white">
                  {stats.comprado}/{stats.activeTotal}
                </strong>{' '}
                insumos ({stats.progressPct}%)
              </span>
              <span className="font-extrabold text-amber-300">
                Total: S/ {formatCurrency(stats.totalSpent)}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-900/50 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#FF7A52] to-emerald-400 rounded-full transition-all duration-300"
                style={{ width: `${stats.progressPct}%` }}
              />
            </div>
          </div>

          {/* 3-Tab Navigation */}
          <div className="grid grid-cols-3 gap-1.5 mt-2.5 bg-slate-950/35 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                playSound('click');
                setActiveTab('lista');
              }}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                activeTab === 'lista'
                  ? 'bg-white text-[#0B2538] shadow-sm'
                  : 'text-sky-100/80 hover:text-white'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Catálogo</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSound('click');
                setActiveTab('mercado');
              }}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                activeTab === 'mercado'
                  ? 'bg-[#F0643B] text-white shadow-sm'
                  : 'text-sky-100/80 hover:text-white'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>Mercado ({stats.falta})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSound('click');
                setActiveTab('resumen');
              }}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                activeTab === 'resumen'
                  ? 'bg-white text-[#0B2538] shadow-sm'
                  : 'text-sky-100/80 hover:text-white'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Resumen</span>
            </button>
          </div>
        </div>
      </header>

      {/* PWA Install Web App Banner */}
      {!isStandalone && showInstallBanner && (
        <div className="max-w-3xl mx-auto px-4 pt-3">
          <div className="bg-gradient-to-r from-[#0B2538] to-[#16425B] text-white rounded-2xl p-3 shadow-sm border border-sky-400/20 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#F0643B] flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold leading-tight truncate">
                  Instala la Web App en tu celular
                </p>
                <p className="text-[11px] text-sky-200/90 truncate">
                  Ábrela con un toque y úsala más rápido en el mercado
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleInstallApp}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#F0643B] hover:bg-[#dc532c] text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Instalar</span>
              </button>
              <button
                type="button"
                onClick={() => setShowInstallBanner(false)}
                title="Cerrar aviso"
                className="p-1.5 rounded-lg text-sky-200 hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 pt-4">
        {/* TAB 1: CATÁLOGO COMPLETO */}
        {activeTab === 'lista' && (
          <>
            {/* Quick Status Filter KPIs */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              <button
                type="button"
                onClick={() => setStatusFilter(statusFilter === 'falta' ? 'all' : 'falta')}
                className={`rounded-xl px-3 py-2 text-left transition border cursor-pointer ${
                  statusFilter === 'falta'
                    ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-rose-300'
                }`}
              >
                <div className={`text-[11px] font-semibold ${statusFilter === 'falta' ? 'text-rose-100' : 'text-rose-600'}`}>
                  Falta comprar
                </div>
                <div className="text-lg font-extrabold">{stats.falta}</div>
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter(statusFilter === 'comprado' ? 'all' : 'comprado')}
                className={`rounded-xl px-3 py-2 text-left transition border cursor-pointer ${
                  statusFilter === 'comprado'
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-emerald-300'
                }`}
              >
                <div className={`text-[11px] font-semibold ${statusFilter === 'comprado' ? 'text-emerald-100' : 'text-emerald-600'}`}>
                  Comprado
                </div>
                <div className="text-lg font-extrabold">{stats.comprado}</div>
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter(statusFilter === 'sobra' ? 'all' : 'sobra')}
                className={`rounded-xl px-3 py-2 text-left transition border cursor-pointer ${
                  statusFilter === 'sobra'
                    ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-sky-300'
                }`}
              >
                <div className={`text-[11px] font-semibold ${statusFilter === 'sobra' ? 'text-sky-100' : 'text-sky-600'}`}>
                  Hay / Sobra
                </div>
                <div className="text-lg font-extrabold">{stats.sobra}</div>
              </button>
            </div>

            {/* Search & Category Pills */}
            <div className="space-y-2.5 mb-4">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar insumo (ej. limón, pota, táper, yuyo, sillao...)"
                  className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-xl text-sm shadow-xs focus:outline-none focus:ring-2 focus:ring-[#0B2538]/20 focus:border-[#0B2538]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
                    activeCategory === 'all'
                      ? 'bg-[#0B2538] text-white border-[#0B2538]'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Todas ({items.length})
                </button>
                {CATEGORIES.map(cat => {
                  const pendingCount = stats.byCategoryFalta[cat.id] || 0;
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
                        isActive
                          ? 'bg-[#0B2538] text-white border-[#0B2538]'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span>{cat.emoji}</span>
                      <span>{cat.label}</span>
                      {pendingCount > 0 && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                            isActive ? 'bg-[#F0643B] text-white' : 'bg-rose-100 text-rose-700'
                          }`}
                        >
                          {pendingCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {statusFilter !== 'all' && (
                <div className="flex items-center justify-between bg-slate-200/80 px-3 py-1.5 rounded-lg text-xs text-slate-700">
                  <span>
                    Filtro activo:{' '}
                    <strong className="uppercase">
                      {statusFilter === 'falta' ? 'Falta comprar' : statusFilter === 'comprado' ? 'Comprados' : 'Hay / Sobra'}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setStatusFilter('all')}
                    className="text-[#0B2538] font-bold underline cursor-pointer"
                  >
                    Ver todos
                  </button>
                </div>
              )}
            </div>

            {/* Grouped Catalog List */}
            {groupedItems.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
                <ShoppingCart className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-700">No hay insumos en esta vista</p>
                <p className="text-xs text-slate-500 mt-1">
                  Cambia el filtro o agrega un insumo nuevo con el botón "+".
                </p>
                {(statusFilter !== 'all' || searchQuery || activeCategory !== 'all') && (
                  <button
                    type="button"
                    onClick={() => {
                      setStatusFilter('all');
                      setActiveCategory('all');
                      setSearchQuery('');
                    }}
                    className="mt-3 text-xs font-bold text-[#F0643B] hover:underline cursor-pointer"
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-5">
                {groupedItems.map(group => (
                  <section key={group.id} className="space-y-2">
                    <h2 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 px-1">
                      <span>{group.emoji}</span>
                      <span>{group.fullLabel}</span>
                      <span className="text-xs font-normal text-slate-400">({group.items.length})</span>
                    </h2>

                    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs divide-y divide-slate-100 overflow-hidden">
                      {group.items.map(item => {
                        const isFalta = item.status === 'falta';
                        const isSobra = item.status === 'sobra';
                        const isComprado = item.status === 'comprado';
                        const showInputs = isFalta || isComprado || isSobra;

                        return (
                          <div
                            key={item.id}
                            className={`p-3 transition-colors ${
                              isComprado
                                ? 'bg-emerald-50/55'
                                : isFalta
                                ? 'bg-rose-50/45'
                                : isSobra
                                ? 'bg-sky-50/45'
                                : 'bg-white'
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                              <div className="flex items-start justify-between gap-2 min-w-0 flex-1">
                                <div className="min-w-0 flex items-center gap-1.5 flex-wrap">
                                  <span
                                    className={`text-sm font-semibold leading-snug ${
                                      isComprado ? 'line-through text-emerald-800' : 'text-slate-800'
                                    }`}
                                  >
                                    {item.name}
                                  </span>
                                  <span className="text-[11px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-medium">
                                    {item.unit}
                                  </span>
                                </div>
                                {item.custom && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteCustom(item.id, item.name)}
                                    className="p-1 text-slate-400 hover:text-rose-600 sm:hidden cursor-pointer"
                                    title="Eliminar"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => toggleStatus(item.id, 'falta')}
                                  className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                                    isFalta
                                      ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                                      : 'bg-white text-slate-600 border-slate-200 hover:border-rose-300 hover:text-rose-700'
                                  }`}
                                >
                                  Falta
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleStatus(item.id, 'sobra')}
                                  className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                                    isSobra
                                      ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                                      : 'bg-white text-slate-600 border-slate-200 hover:border-sky-300 hover:text-sky-700'
                                  }`}
                                >
                                  Hay
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleStatus(item.id, 'comprado')}
                                  className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                                    isComprado
                                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                                      : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300 hover:text-emerald-700'
                                  }`}
                                >
                                  Comprado
                                </button>

                                {item.custom && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteCustom(item.id, item.name)}
                                    className="hidden sm:inline-flex p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                                    title="Eliminar insumo"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </div>

                            {showInputs && (
                              <div className="mt-2.5 pt-2.5 border-t border-slate-200/60 grid grid-cols-2 sm:grid-cols-3 gap-2">
                                {(isFalta || isComprado) && (
                                  <>
                                    <div>
                                      <label className="block text-[10px] font-semibold uppercase tracking-wide text-slate-500 mb-0.5">
                                        Cantidad ({item.unit})
                                      </label>
                                      <input
                                        type="text"
                                        value={item.qty}
                                        onChange={(e) => updateItem(item.id, { qty: e.target.value })}
                                        placeholder={`Ej: 3 ${item.unit}`}
                                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2538]"
                                      />
                                    </div>

                                    <div>
                                      <label className="block text-[10px] font-semibold uppercase tracking-wide text-slate-500 mb-0.5">
                                        Precio real (S/)
                                      </label>
                                      <input
                                        type="number"
                                        inputMode="decimal"
                                        step="0.10"
                                        min="0"
                                        value={item.price}
                                        onChange={(e) => updateItem(item.id, { price: e.target.value })}
                                        placeholder="0.00"
                                        className="w-full px-2.5 py-1.5 text-xs font-bold bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
                                      />
                                    </div>
                                  </>
                                )}

                                <div className={isSobra ? 'col-span-2 sm:col-span-3' : 'col-span-2 sm:col-span-1'}>
                                  <label className="block text-[10px] font-semibold uppercase tracking-wide text-slate-500 mb-0.5">
                                    {isSobra ? '¿Cuánto sobra? (opcional)' : 'Nota (opcional)'}
                                  </label>
                                  <input
                                    type="text"
                                    value={item.note}
                                    onChange={(e) => updateItem(item.id, { note: e.target.value })}
                                    placeholder={isSobra ? 'Ej: queda medio saco' : 'Ej: bien fresco / puesto 12'}
                                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2538]"
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </>
        )}

        {/* TAB 2: MODO MERCADO (una sola mano, grande y directo) */}
        {activeTab === 'mercado' && (
          <div className="space-y-4">
            {marketItems.pending.length === 0 && marketItems.done.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
                <Store className="w-12 h-12 text-[#F0643B] mx-auto mb-3 opacity-80" />
                <h2 className="text-base font-bold text-slate-800">Tu carrito de mercado está vacío</h2>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Ve a la pestaña <strong>Catálogo</strong> y marca como <strong>"Falta"</strong> todo lo que necesitas comprar hoy. Aquí aparecerán en tarjetas grandes listas para tachar en el mercado.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('lista')}
                  className="mt-4 px-4 py-2.5 rounded-xl bg-[#0B2538] text-white text-xs font-bold cursor-pointer"
                >
                  Ir al Catálogo
                </button>
              </div>
            ) : (
              <>
                {/* Pending in Market */}
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between px-1">
                    <h2 className="text-sm font-extrabold text-rose-700 flex items-center gap-1.5">
                      <span>🔴 Por comprar ahora ({marketItems.pending.length})</span>
                    </h2>
                  </div>

                  {marketItems.pending.length === 0 ? (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center">
                      <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-1" />
                      <p className="text-sm font-bold text-emerald-800">¡Terminaste todas tus compras!</p>
                      <p className="text-xs text-emerald-700">Ya puedes enviar el cierre por WhatsApp.</p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {marketItems.pending.map(item => {
                        const cat = CATEGORIES.find(c => c.id === item.category);
                        return (
                          <div
                            key={item.id}
                            className="bg-white rounded-2xl border-2 border-rose-200/80 p-3.5 shadow-xs space-y-3"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <span className="text-[11px] font-semibold text-slate-500">
                                  {cat?.emoji} {cat?.label}
                                </span>
                                <h3 className="text-base font-bold text-slate-900 leading-snug">
                                  {item.name}
                                </h3>
                                {item.note && (
                                  <p className="text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md inline-block mt-1">
                                    📝 {item.note}
                                  </p>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleStatus(item.id, 'comprado')}
                                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm cursor-pointer"
                              >
                                <Check className="w-4 h-4" />
                                <span>Listo</span>
                              </button>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                              <div>
                                <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                                  Cantidad ({item.unit})
                                </label>
                                <input
                                  type="text"
                                  value={item.qty}
                                  onChange={(e) => updateItem(item.id, { qty: e.target.value })}
                                  placeholder={`Ej: 5 ${item.unit}`}
                                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0B2538]"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold uppercase text-emerald-700 mb-1">
                                  Precio pagado (S/)
                                </label>
                                <input
                                  type="number"
                                  inputMode="decimal"
                                  step="0.10"
                                  min="0"
                                  value={item.price}
                                  onChange={(e) => updateItem(item.id, { price: e.target.value })}
                                  placeholder="0.00"
                                  className="w-full px-3 py-2 text-sm font-extrabold bg-emerald-50/40 border border-emerald-300 rounded-xl focus:outline-none focus:border-emerald-600"
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>

                {/* Already Bought in Market */}
                {marketItems.done.length > 0 && (
                  <section className="space-y-2 pt-2">
                    <h2 className="text-sm font-bold text-emerald-700 px-1">
                      ✅ Ya en tu carrito ({marketItems.done.length})
                    </h2>
                    <div className="bg-white rounded-2xl border border-emerald-200 divide-y divide-slate-100 overflow-hidden">
                      {marketItems.done.map(item => (
                        <div key={item.id} className="p-3 flex items-center justify-between gap-2 bg-emerald-50/35">
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-emerald-900 line-through truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-slate-600">
                              {item.qty ? `${item.qty} • ` : ''}
                              <strong className="text-emerald-700">
                                {item.price ? `S/ ${formatCurrency(item.price)}` : 'Sin precio'}
                              </strong>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleStatus(item.id, 'falta')}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-200 text-slate-600 hover:text-rose-600 cursor-pointer shrink-0"
                          >
                            Deshacer
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </div>
        )}

        {/* TAB 3: RESUMEN E HISTORIAL */}
        {activeTab === 'resumen' && (
          <div className="space-y-4">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                <div className="text-xs font-semibold text-slate-500">Gasto de hoy</div>
                <div className="text-2xl font-extrabold text-[#0B2538] mt-1">
                  S/ {formatCurrency(stats.totalSpent)}
                </div>
                <div className="text-[11px] text-emerald-600 font-medium mt-0.5">
                  {stats.comprado} productos comprados
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-slate-500">Guardar jornada</div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Archiva el gasto de hoy para comparar después.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveToHistory}
                  className="mt-2 inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl bg-[#0B2538] hover:bg-[#133b56] text-white text-xs font-bold cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Guardar hoy</span>
                </button>
              </div>
            </div>

            {/* Chart by Category */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
              <h2 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-[#F0643B]" />
                <span>Gasto por zona del mercado (S/)</span>
              </h2>
              {stats.totalSpent === 0 ? (
                <p className="text-xs text-slate-500 py-8 text-center">
                  Ingresa precios reales en S/ a tus productos comprados para ver el gráfico de gastos por zona.
                </p>
              ) : (
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.chartData} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                      <Tooltip
                        formatter={(value) => [`S/ ${formatCurrency(value)}`, 'Gastado']}
                        contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                      />
                      <Bar dataKey="gasto" radius={[8, 8, 0, 0]}>
                        {stats.chartData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* History List */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                  <History className="w-4 h-4 text-[#0B2538]" />
                  <span>Historial de compras ({history.length})</span>
                </h2>
              </div>

              {history.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">
                  Aún no has guardado ninguna jornada. Cuando termines tus compras, pulsa <strong>"Guardar hoy"</strong>.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {history.map(h => (
                    <div key={h.id} className="py-3 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-slate-800 capitalize">{h.date}</p>
                        <p className="text-[11px] text-slate-500">{h.count} insumos registrados</p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-extrabold text-emerald-700">
                          S/ {formatCurrency(h.total)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteHistory(h.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                          title="Eliminar registro"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Sticky Bottom WhatsApp Action Bar */}
      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-slate-200 shadow-lg z-30">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => openWhatsAppPreview('lista')}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0B2538] hover:bg-[#123650] text-white text-xs sm:text-sm font-bold py-3 px-3 rounded-xl shadow-xs transition cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#FF7A52] shrink-0" />
            <span className="truncate">Lista a WhatsApp ({stats.falta})</span>
          </button>

          <button
            type="button"
            onClick={() => openWhatsAppPreview('cierre')}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold py-3 px-3 rounded-xl shadow-xs transition cursor-pointer"
          >
            <Receipt className="w-4 h-4 shrink-0" />
            <span className="truncate">Cierre S/ {formatCurrency(stats.totalSpent)}</span>
          </button>
        </div>
      </div>

      {/* Add Custom Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
            <div className="bg-[#0B2538] text-white px-4 py-3 flex items-center justify-between">
              <h3 className="font-bold text-sm">Agregar nuevo insumo</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddItem} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nombre del producto</label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ej: Conchas pala, salsa tártara, ají charapita..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#0B2538]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Zona / Categoría</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:border-[#0B2538]"
                  >
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.emoji} {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Unidad</label>
                  <input
                    type="text"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    placeholder="kg, bolsa, unid..."
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#0B2538]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Estado inicial</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'falta', label: 'Falta' },
                    { id: 'sobra', label: 'Hay / Sobra' },
                    { id: 'none', label: 'Solo guardar' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setNewStatus(opt.id)}
                      className={`py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        newStatus === opt.id
                          ? 'bg-[#0B2538] text-white border-[#0B2538]'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#F0643B] hover:bg-[#dc532c] text-white cursor-pointer"
                >
                  Guardar insumo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* WhatsApp Preview & Send Modal */}
      {showWaModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden flex flex-col max-h-[88vh]">
            <div className="bg-[#0B2538] text-white px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-sm">
                  {waMode === 'lista' ? 'Enviar Lista de Compras' : 'Enviar Cierre con Gastos'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowWaModal(false)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-slate-100 border-b border-slate-200 flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setWaMode('lista')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  waMode === 'lista' ? 'bg-white text-[#0B2538] shadow-xs' : 'text-slate-500'
                }`}
              >
                📋 Lista de faltantes
              </button>
              <button
                type="button"
                onClick={() => setWaMode('cierre')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  waMode === 'cierre' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500'
                }`}
              >
                🧾 Cierre con precios
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1 bg-[#ECE5DD]">
              <div className="bg-[#DCF8C6] text-slate-900 rounded-xl p-3.5 shadow-xs text-xs whitespace-pre-wrap font-sans leading-relaxed border border-emerald-200">
                {whatsappPreviewText}
              </div>
            </div>

            <div className="p-3 bg-white border-t border-slate-200 space-y-2 shrink-0">
              <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
                <span>
                  Destino:{' '}
                  <strong className="text-slate-700">
                    {settings.chooseChatInWhatsApp || !settings.whatsappNumber
                      ? 'Elegir chat/grupo en WhatsApp'
                      : `+${settings.whatsappNumber}`}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setShowWaModal(false);
                    setShowSettingsModal(true);
                  }}
                  className="text-[#F0643B] font-semibold hover:underline cursor-pointer"
                >
                  Cambiar
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copiado' : 'Copiar'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Abrir y enviar en WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal: WhatsApp + Optional Supabase */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-[#0B2538] text-white px-4 py-3 flex items-center justify-between shrink-0">
              <h3 className="font-bold text-sm">WhatsApp y Base de Datos</h3>
              <button
                type="button"
                onClick={() => setShowSettingsModal(false)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-4 overflow-y-auto">
              {/* WhatsApp Section */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                  1. Envío a WhatsApp
                </h4>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.chooseChatInWhatsApp}
                    onChange={(e) =>
                      setSettings(prev => ({ ...prev, chooseChatInWhatsApp: e.target.checked }))
                    }
                    className="mt-1 rounded border-slate-300"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    <strong>Elegir chat o grupo al abrir WhatsApp</strong> (ideal si tienen un grupo de compras).
                  </span>
                </label>

                {!settings.chooseChatInWhatsApp && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Número de WhatsApp (con 51)
                    </label>
                    <input
                      type="tel"
                      value={settings.whatsappNumber}
                      onChange={(e) =>
                        setSettings(prev => ({ ...prev, whatsappNumber: e.target.value }))
                      }
                      placeholder="51943534956"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#0B2538]"
                    />
                  </div>
                )}
              </div>

              {/* Supabase Optional Section */}
              <div className="pt-3 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold uppercase tracking-wide text-slate-500 flex items-center gap-1.5">
                    <Cloud className="w-3.5 h-3.5 text-emerald-600" />
                    <span>2. Supabase (Opcional — varios celulares)</span>
                  </h4>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Sin configurar esto, todo se guarda gratis en tu celular. Si quieres sincronizar con otro celular en vivo, pega aquí tus claves gratuitas de Supabase.
                </p>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Project URL (https://...supabase.co)
                  </label>
                  <input
                    type="url"
                    value={settings.supabaseUrl}
                    onChange={(e) =>
                      setSettings(prev => ({ ...prev, supabaseUrl: e.target.value }))
                    }
                    placeholder="https://tuproyecto.supabase.co"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Anon Public Key
                  </label>
                  <input
                    type="password"
                    value={settings.supabaseKey}
                    onChange={(e) =>
                      setSettings(prev => ({ ...prev, supabaseKey: e.target.value }))
                    }
                    placeholder="sb_publishable_..."
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={syncBusy}
                    onClick={handleSupabasePush}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                  >
                    <CloudUpload className="w-3.5 h-3.5" />
                    <span>Subir a nube</span>
                  </button>
                  <button
                    type="button"
                    disabled={syncBusy}
                    onClick={handleSupabasePull}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                  >
                    <CloudDownload className="w-3.5 h-3.5" />
                    <span>Bajar de nube</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowSettingsModal(false);
                  showToastMessage('Configuración guardada');
                }}
                className="w-full py-2.5 rounded-xl bg-[#0B2538] text-white text-xs font-bold hover:bg-[#123650] cursor-pointer"
              >
                Listo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl overflow-hidden">
            <div className="bg-[#0B2538] text-white px-4 py-3 flex items-center justify-between">
              <h3 className="font-bold text-sm">Nueva jornada de compras</h3>
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                Esto limpia los estados y precios del día para empezar una nueva compra. Tus productos agregados y el historial guardado se mantienen intactos.
              </p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleReset(true)}
                  className="w-full py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
                >
                  Limpiar compras y mantener "Hay / Sobra"
                </button>
                <button
                  type="button"
                  onClick={() => handleReset(false)}
                  className="w-full py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                >
                  Limpiar absolutamente todo
                </button>
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Install Web App Instructions Modal (iOS / Fallback) */}
      {showIosModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl overflow-hidden">
            <div className="bg-[#0B2538] text-white px-4 py-3 flex items-center justify-between">
              <h3 className="font-bold text-sm flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-[#FF7A52]" />
                <span>Instalar como App</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowIosModal(false)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3 text-xs text-slate-700 leading-relaxed">
              {isIos ? (
                <>
                  <p className="font-semibold text-slate-900">En iPhone / Safari:</p>
                  <ol className="list-decimal pl-4 space-y-1.5">
                    <li>Toca el botón <strong>Compartir</strong> (cuadrado con flecha hacia arriba) en la barra inferior.</li>
                    <li>Desliza y elige <strong>Agregar a inicio</strong>.</li>
                    <li>Toca <strong>Agregar</strong> y listo: aparecerá el ícono de 🦀 Bebé Cangrejo.</li>
                  </ol>
                </>
              ) : (
                <>
                  <p className="font-semibold text-slate-900">En Android / Chrome:</p>
                  <ol className="list-decimal pl-4 space-y-1.5">
                    <li>Toca el menú de tres puntos (<strong>⋮</strong>) arriba a la derecha en Chrome.</li>
                    <li>Elige <strong>Instalar aplicación</strong> o <strong>Agregar a la pantalla principal</strong>.</li>
                    <li>Confirma en <strong>Instalar</strong> para abrirla en pantalla completa.</li>
                  </ol>
                </>
              )}
              <button
                type="button"
                onClick={() => setShowIosModal(false)}
                className="w-full py-2.5 rounded-xl bg-[#0B2538] text-white text-xs font-bold cursor-pointer mt-2"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg whitespace-nowrap">
          {toast}
        </div>
      )}
    </div>
  );
}
