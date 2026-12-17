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
  Smartphone,
  Moon,
  Sun,
  Users,
  UserCheck,
  Star,
  Flame,
  HelpCircle,
  ArrowRight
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
const HERO_IMG = '/hero-ceviche.jpg';
const MASCOT_IMG = '/mascot-chef.jpg';

const MOTION_STYLES = '@keyframes bcFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } } @keyframes bcPulseRing { 0% { transform: scale(0.95); opacity: 0.75; } 70% { transform: scale(1.28); opacity: 0; } 100% { transform: scale(1.28); opacity: 0; } } @keyframes bcSlideUp { 0% { transform: translateY(22px) scale(0.97); opacity: 0; } 100% { transform: translateY(0) scale(1); opacity: 1; } } @keyframes bcPopIn { 0% { transform: scale(0.92) translateY(6px); opacity: 0; } 100% { transform: scale(1) translateY(0); opacity: 1; } } @keyframes bcShimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } } @keyframes bcTyping { 0%, 80%, 100% { transform: translateY(0); opacity: 0.4; } 40% { transform: translateY(-4px); opacity: 1; } } .bc-float { animation: bcFloat 3.2s ease-in-out infinite; } .bc-pulse-ring { animation: bcPulseRing 2.2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite; } .bc-slide-up { animation: bcSlideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1) both; } .bc-pop-in { animation: bcPopIn 0.22s ease-out both; } .bc-shimmer { background-size: 200% 100%; animation: bcShimmer 2.8s linear infinite; } .bc-dot-1 { animation: bcTyping 1.1s infinite 0s; } .bc-dot-2 { animation: bcTyping 1.1s infinite 0.18s; } .bc-dot-3 { animation: bcTyping 1.1s infinite 0.36s; }';

const FAQ_OPTIONS = [
  {
    id: 'marcar',
    shortLabel: '🔴 ¿Cómo marco qué falta o sobra?',
    keywords: ['falta', 'sobra', 'hay', 'marcar', 'lista', 'como usar', 'empezar'],
    answer:
      'Es súper fácil:\n\n1️⃣ En la pestaña **Catálogo**, busca cualquier insumo (ej. Limón o Pota).\n2️⃣ Toca **Falta** (rojo) si hay que comprarlo hoy, o **Hay** (azul) si todavía sobra en el local.\n3️⃣ Si quieres, anota la cantidad (ej. *5 kg*) o una nota rápida.\n\n¡Todo se guarda solo al instante!',
    actionLabel: 'Ir al Catálogo',
    actionType: 'tab_lista'
  },
  {
    id: 'mercado',
    shortLabel: '🛒 ¿Cómo anoto precios en el mercado?',
    keywords: ['precio', 'precios', 'mercado', 'soles', 'gasto', 'comprar', 'cuanto'],
    answer:
      'Cuando ya estés comprando en el terminal o mercado:\n\n1️⃣ Toca la pestaña **Mercado** abajo (ahí solo salen los productos marcados como *Falta*, en tarjetas grandes).\n2️⃣ Escribe la cantidad y el **precio real en soles (S/)** que acabas de pagar.\n3️⃣ Toca el botón verde **Listo** y escucharás el sonido de confirmación. El total en S/ se suma automáticamente.',
    actionLabel: 'Abrir Modo Mercado',
    actionType: 'tab_mercado'
  },
  {
    id: 'hermanos',
    shortLabel: '👨‍👩‍👦‍👦 ¿Cómo ven mis hermanos lo que marco?',
    keywords: ['hermanos', 'familia', 'equipo', 'nube', 'sincronizar', 'varios', 'nombre'],
    answer:
      '¡Todos están conectados a la misma lista en vivo!\n\n• Cada vez que un hermano marca algo, en pocos segundos aparece igual en los celulares de los demás.\n• Entra a la pestaña **Equipo** abajo y pon tu nombre (ej. *Alex*, *Luis*...) para que al lado de cada insumo salga quién lo pidió o lo compró.\n• Si quieres actualizar al instante, toca la etiqueta verde **En vivo** arriba.',
    actionLabel: 'Poner mi nombre en Equipo',
    actionType: 'tab_ajustes'
  },
  {
    id: 'whatsapp',
    shortLabel: '💬 ¿Cómo mando la lista o cierre por WhatsApp?',
    keywords: ['whatsapp', 'enviar', 'grupo', 'cierre', 'compartir', 'mensaje'],
    answer:
      'Abajo siempre tienes 2 botones rápidos:\n\n• **Lista WhatsApp:** arma el mensaje ordenado con todo lo que falta comprar (y avisa qué ya sobra para no comprar doble).\n• **Cierre de gastos:** manda el reporte final con todo lo comprado, precios reales y el total gastado.\n\nAl darle **Enviar**, podrás elegir el grupo de WhatsApp de la familia.',
    actionLabel: 'Ver vista previa WhatsApp',
    actionType: 'open_wa'
  },
  {
    id: 'instalar',
    shortLabel: '📲 ¿Cómo instalo la app en mi celular?',
    keywords: ['instalar', 'app', 'descargar', 'icono', 'pantalla', 'celular', 'iphone', 'android'],
    answer:
      'No necesitas Play Store ni App Store:\n\n• **En Android (Chrome):** toca el botón **Instalar** del banner superior (o menú ⋮ > *Instalar aplicación*).\n• **En iPhone (Safari):** toca el botón **Compartir** abajo y elige *Agregar a inicio*.\n\nQuedará el ícono 3D de **Bebé Cangrejo** en tu celular.',
    actionLabel: 'Ver guía / Instalar ahora',
    actionType: 'install'
  },
  {
    id: 'nuevo_limpiar',
    shortLabel: '➕ ¿Cómo agrego un insumo o limpio el día?',
    keywords: ['agregar', 'nuevo', 'producto', 'limpiar', 'borrar', 'reiniciar', 'otro dia'],
    answer:
      '• **Para agregar un producto nuevo:** toca el botón naranja **+ Nuevo** arriba a la derecha, pon el nombre y la zona.\n• **Para empezar un nuevo fin de semana:** primero entra a **Resumen > Guardar hoy** (si quieres archivar el gasto) y luego toca el botón de reinicio (**↺**) junto al Total en S/. Puedes limpiar las compras manteniendo lo que aún sobra.',
    actionLabel: 'Agregar nuevo insumo',
    actionType: 'open_add'
  }
];

const CATEGORIES = [
  { id: 'pesquero', label: 'Pesquero', fullLabel: 'Pescados y Mariscos', emoji: '🐟', icon: Fish, barColor: '#0ea5e9' },
  { id: 'verduras', label: 'Verduras', fullLabel: 'Verduras, Hierbas y Tubérculos', emoji: '🍋', icon: Leaf, barColor: '#10b981' },
  { id: 'abarrotes', label: 'Abarrotes', fullLabel: 'Abarrotes, Condimentos y Salsas', emoji: '🧂', icon: UtensilsCrossed, barColor: '#f59e0b' },
  { id: 'bebidas', label: 'Bebidas', fullLabel: 'Bebidas y Cervezas', emoji: '🍺', icon: Beer, barColor: '#f97316' },
  { id: 'descartables', label: 'Descartables', fullLabel: 'Descartables y Delivery', emoji: '🥡', icon: Package, barColor: '#6366f1' },
  { id: 'limpieza', label: 'Limpieza', fullLabel: 'Limpieza, Higiene y Local', emoji: '🧼', icon: Sparkles, barColor: '#14b8a6' }
];

const INITIAL_ITEMS = [
  // 1. Pescados y Mariscos
  { id: 'p1', category: 'pesquero', name: 'Filete de pescado del día (ceviche)', unit: 'kg', fav: true },
  { id: 'p2', category: 'pesquero', name: 'Espinazo y cabezas (chilcano / fondo)', unit: 'kg', fav: true },
  { id: 'p3', category: 'pesquero', name: 'Recortes de pescado (leche de tigre)', unit: 'kg', fav: true },
  { id: 'p4', category: 'pesquero', name: 'Pota (chicharrón / arroz / mixto)', unit: 'kg', fav: true },
  { id: 'p5', category: 'pesquero', name: 'Langostinos', unit: 'kg', fav: true },
  { id: 'p6', category: 'pesquero', name: 'Calamar / anillas', unit: 'kg' },
  { id: 'p7', category: 'pesquero', name: 'Pulpo', unit: 'kg' },
  { id: 'p8', category: 'pesquero', name: 'Choros', unit: 'doc' },
  { id: 'p9', category: 'pesquero', name: 'Conchas negras', unit: 'doc' },
  { id: 'p10', category: 'pesquero', name: 'Conchas de abanico', unit: 'doc' },
  { id: 'p11', category: 'pesquero', name: 'Caracol', unit: 'kg' },
  { id: 'p12', category: 'pesquero', name: 'Mixtura de mariscos', unit: 'kg', fav: true },
  { id: 'p13', category: 'pesquero', name: 'Pescado entero (sudado / frito)', unit: 'kg' },
  { id: 'p14', category: 'pesquero', name: 'Cangrejo / jaiba (parihuela)', unit: 'doc' },
  { id: 'p15', category: 'pesquero', name: 'Camarones (chupe)', unit: 'kg' },
  { id: 'p16', category: 'pesquero', name: 'Filete de pollo (chaufa / chicharrón)', unit: 'kg' },
  { id: 'p17', category: 'pesquero', name: 'Hielo en escamas o cubos', unit: 'bolsa', fav: true },

  // 2. Verduras, Hierbas y Tubérculos
  { id: 'v1', category: 'verduras', name: 'Limón sutil', unit: 'malla/kg', fav: true },
  { id: 'v2', category: 'verduras', name: 'Cebolla roja', unit: 'kg', fav: true },
  { id: 'v3', category: 'verduras', name: 'Ají limo (rojo / amarillo / verde)', unit: 'kg', fav: true },
  { id: 'v4', category: 'verduras', name: 'Ají amarillo fresco', unit: 'kg' },
  { id: 'v5', category: 'verduras', name: 'Rocoto', unit: 'unid' },
  { id: 'v6', category: 'verduras', name: 'Ají charapita', unit: 'bolsa' },
  { id: 'v7', category: 'verduras', name: 'Culantro', unit: 'atado', fav: true },
  { id: 'v8', category: 'verduras', name: 'Perejil', unit: 'atado' },
  { id: 'v9', category: 'verduras', name: 'Apio (leche de tigre / chilcano)', unit: 'atado', fav: true },
  { id: 'v10', category: 'verduras', name: 'Kion (jengibre)', unit: 'kg', fav: true },
  { id: 'v11', category: 'verduras', name: 'Ajo entero o pelado', unit: 'kg' },
  { id: 'v12', category: 'verduras', name: 'Huacatay (chupe)', unit: 'atado' },
  { id: 'v13', category: 'verduras', name: 'Lechuga (americana o crespa)', unit: 'unid', fav: true },
  { id: 'v14', category: 'verduras', name: 'Tomate italiano', unit: 'kg' },
  { id: 'v15', category: 'verduras', name: 'Cebolla china (chaufa)', unit: 'atado' },
  { id: 'v16', category: 'verduras', name: 'Pimiento rojo / verde', unit: 'kg' },
  { id: 'v17', category: 'verduras', name: 'Zanahoria', unit: 'kg' },
  { id: 'v18', category: 'verduras', name: 'Arverjitas (arroz con mariscos)', unit: 'kg' },
  { id: 'v19', category: 'verduras', name: 'Habas (chupe)', unit: 'kg' },
  { id: 'v20', category: 'verduras', name: 'Palta (causa / entradas)', unit: 'kg' },
  { id: 'v21', category: 'verduras', name: 'Holantao / frejolito chino', unit: 'bolsa' },
  { id: 'v22', category: 'verduras', name: 'Camote (amarillo o morado)', unit: 'kg', fav: true },
  { id: 'v23', category: 'verduras', name: 'Naranja (para camote glaseado)', unit: 'kg' },
  { id: 'v24', category: 'verduras', name: 'Choclo (mazorca o desgranado)', unit: 'unid/kg', fav: true },
  { id: 'v25', category: 'verduras', name: 'Yuca', unit: 'kg' },
  { id: 'v26', category: 'verduras', name: 'Papa blanca / amarilla', unit: 'kg' },
  { id: 'v27', category: 'verduras', name: 'Papa para freír', unit: 'kg' },
  { id: 'v28', category: 'verduras', name: 'Yuyo (alga marina)', unit: 'bolsa', fav: true },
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
  { id: 'a22', category: 'abarrotes', name: 'Aceite vegetal (frituras y cocina)', unit: 'galonera', fav: true },
  { id: 'a23', category: 'abarrotes', name: 'Mantequilla / margarina', unit: 'barra' },
  { id: 'a24', category: 'abarrotes', name: 'Arroz (arroz con mariscos / chaufa)', unit: 'kg/saco', fav: true },
  { id: 'a25', category: 'abarrotes', name: 'Harina sin preparar (apanado)', unit: 'kg' },
  { id: 'a26', category: 'abarrotes', name: 'Chuño / maicena', unit: 'kg' },
  { id: 'a27', category: 'abarrotes', name: 'Harina de maíz / polenta (crocante)', unit: 'kg' },
  { id: 'a28', category: 'abarrotes', name: 'Fideo canuto / cabello de ángel', unit: 'pqte' },
  { id: 'a29', category: 'abarrotes', name: 'Masa wantán (chaufa)', unit: 'pqte' },
  { id: 'a30', category: 'abarrotes', name: 'Maíz chulpi (cancha serrana)', unit: 'kg', fav: true },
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
  { id: 'b1', category: 'bebidas', name: 'Cerveza Pilsen', unit: 'caja', fav: true },
  { id: 'b2', category: 'bebidas', name: 'Cerveza Cristal', unit: 'caja' },
  { id: 'b3', category: 'bebidas', name: 'Cerveza Cusqueña', unit: 'caja' },
  { id: 'b4', category: 'bebidas', name: 'Cerveza negra (parihuela / sudado)', unit: 'unid' },
  { id: 'b5', category: 'bebidas', name: 'Inca Kola (personal / 1.5L / 3L)', unit: 'pqte', fav: true },
  { id: 'b6', category: 'bebidas', name: 'Coca-Cola (personal / 1.5L / 3L)', unit: 'pqte' },
  { id: 'b7', category: 'bebidas', name: 'Agua mineral (con y sin gas)', unit: 'pqte' },

  // 5. Descartables y Delivery
  { id: 'd1', category: 'descartables', name: 'Táperes chicos (envases)', unit: 'ciento' },
  { id: 'd2', category: 'descartables', name: 'Táperes medianos', unit: 'ciento', fav: true },
  { id: 'd3', category: 'descartables', name: 'Táperes grandes (dúos / tríos)', unit: 'ciento', fav: true },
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
  { id: 'l12', category: 'limpieza', name: 'Balón de gas (10 kg o 45 kg)', unit: 'balón', fav: true },
  { id: 'l13', category: 'limpieza', name: 'Fósforos / encendedor', unit: 'unid' }
].map(item => ({
  ...item,
  fav: Boolean(item.fav),
  status: 'none',
  qty: '',
  price: '',
  note: '',
  updatedBy: '',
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
      weekday: 'short',
      day: '2-digit',
      month: 'short'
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
      if (saved) {
        return {
          whatsappNumber: '51943534956',
          chooseChatInWhatsApp: true,
          soundEnabled: true,
          darkMode: false,
          userName: 'Alex',
          supabaseUrl: '',
          supabaseKey: '',
          ...JSON.parse(saved)
        };
      }
    } catch {
      // ignore
    }
    return {
      whatsappNumber: '51943534956',
      chooseChatInWhatsApp: true,
      soundEnabled: true,
      darkMode: false,
      userName: 'Alex',
      supabaseUrl: '',
      supabaseKey: ''
    };
  });

  const [activeTab, setActiveTab] = useState('lista'); // 'lista' | 'mercado' | 'resumen' | 'ajustes'
  const [activeCategory, setActiveCategory] = useState('all'); // 'all' | 'favs' | category id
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
  const [syncStatus, setSyncStatus] = useState('idle');
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [showInstallBanner, setShowInstallBanner] = useState(true);
  const [showIosModal, setShowIosModal] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatTyping, setChatTyping] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: '¡Hola! Soy **Cangrejito** 🦀, tu asistente de Cevichería Bebé Cangrejo. Déjame ayudarte: toca cualquier pregunta de abajo y te explico paso a paso.'
    }
  ]);
  const chatEndRef = useRef(null);
  const skipNextAutoPushRef = useRef(true);
  const hasLoadedCloudRef = useRef(false);

  // Add item form state
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('pesquero');
  const [newUnit, setNewUnit] = useState('kg');
  const [newStatus, setNewStatus] = useState('falta');

  const dark = Boolean(settings.darkMode);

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

  // Tactile haptic feedback on Android + synthesized Web Audio API sound effects
  const triggerHaptic = (pattern) => {
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch {
      // ignore
    }
  };

  const playSound = (type) => {
    if (type === 'comprado') triggerHaptic([18, 30, 22]);
    else if (type === 'falta' || type === 'sobra') triggerHaptic(12);
    else if (type === 'send') triggerHaptic([20, 40, 25]);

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
        gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration + 0.02);
      };

      if (type === 'comprado') {
        beep(587.33, 0, 0.11, 'triangle', 0.16);
        beep(880, 0.06, 0.14, 'triangle', 0.16);
        beep(1174.66, 0.12, 0.22, 'sine', 0.14);
      } else if (type === 'falta') {
        beep(440, 0, 0.08, 'sine', 0.12);
        beep(554.37, 0.055, 0.09, 'sine', 0.12);
      } else if (type === 'sobra') {
        beep(349.23, 0, 0.08, 'sine', 0.1);
      } else if (type === 'add') {
        beep(523.25, 0, 0.09, 'triangle', 0.13);
        beep(783.99, 0.07, 0.15, 'triangle', 0.13);
      } else if (type === 'send') {
        beep(523.25, 0, 0.12, 'triangle', 0.14);
        beep(659.25, 0.07, 0.12, 'triangle', 0.14);
        beep(783.99, 0.14, 0.15, 'triangle', 0.14);
        beep(1046.5, 0.21, 0.28, 'sine', 0.15);
      } else if (type === 'reset') {
        beep(420, 0, 0.09, 'sine', 0.1);
        beep(290, 0.07, 0.13, 'sine', 0.1);
      } else {
        beep(392, 0, 0.05, 'sine', 0.07);
      }
    } catch {
      // ignore
    }
  };

  const showToastMessage = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast(prev => (prev === msg ? null : prev));
    }, 2600);
  };

  // PWA Install detection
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
      title: '🦀 Compras — Cevichería Bebé Cangrejo',
      text: 'Lista compartida de compras diarias de Cevichería Bebé Cangrejo 🦀📋',
      url: window.location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch {
      // cancelled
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

  // Supabase Cloud Sync
  const effectiveSupabaseUrl = (settings.supabaseUrl || ENV_SUPABASE_URL || '').trim();
  const effectiveSupabaseKey = (settings.supabaseKey || ENV_SUPABASE_KEY || '').trim();
  const hasSupabaseConfig = Boolean(
    effectiveSupabaseUrl.startsWith('https://') &&
    effectiveSupabaseKey.length > 10
  );

  const pushToSupabase = async (silent = false) => {
    if (!hasSupabaseConfig) {
      if (!silent) showToastMessage('Configura tu URL y Clave de Supabase primero');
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
        showToastMessage('Sincronizado con la nube');
      }
    } catch {
      setSyncStatus('error');
      if (!silent) showToastMessage('No se pudo conectar a Supabase.');
    } finally {
      setSyncBusy(false);
    }
  };

  const pullFromSupabase = async (silent = false) => {
    if (!hasSupabaseConfig) {
      if (!silent) showToastMessage('Configura tu URL y Clave de Supabase primero');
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
        if (!silent) showToastMessage('Conectado — lista lista para empezar');
      }
      hasLoadedCloudRef.current = true;
    } catch {
      setSyncStatus('error');
      if (!silent) showToastMessage('Error al leer desde Supabase.');
    } finally {
      setSyncBusy(false);
    }
  };

  const handleSupabasePush = () => pushToSupabase(false);
  const handleSupabasePull = () => pullFromSupabase(false);

  useEffect(() => {
    if (!hasSupabaseConfig) return;
    pullFromSupabase(true);
    const interval = setInterval(() => {
      pullFromSupabase(true);
    }, 8000);
    const onFocus = () => pullFromSupabase(true);
    window.addEventListener('focus', onFocus);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
    };
  }, [hasSupabaseConfig, effectiveSupabaseUrl, effectiveSupabaseKey]);

  useEffect(() => {
    if (!hasSupabaseConfig || !hasLoadedCloudRef.current) return;
    if (skipNextAutoPushRef.current) {
      skipNextAutoPushRef.current = false;
      return;
    }
    const timer = setTimeout(() => {
      pushToSupabase(true);
    }, 800);
    return () => clearTimeout(timer);
  }, [items, history]);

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
      if (activeCategory === 'favs' && !item.fav) return false;
      if (activeCategory !== 'all' && activeCategory !== 'favs' && item.category !== activeCategory) return false;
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
    const actor = (settings.userName || '').trim();
    setItems(prev =>
      prev.map(item => {
        if (item.id !== id) return item;
        const nextStatus = item.status === targetStatus ? 'none' : targetStatus;
        playSound(nextStatus === 'none' ? 'click' : nextStatus);
        return {
          ...item,
          status: nextStatus,
          updatedBy: nextStatus === 'none' ? '' : actor
        };
      })
    );
  };

  const toggleFav = (id) => {
    playSound('click');
    setItems(prev => prev.map(item => (item.id === id ? { ...item, fav: !item.fav } : item)));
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
      fav: true,
      status: newStatus,
      qty: '',
      price: '',
      note: '',
      updatedBy: newStatus === 'none' ? '' : (settings.userName || '').trim(),
      custom: true
    };
    setItems(prev => [created, ...prev]);
    setNewName('');
    setNewUnit('kg');
    setShowAddModal(false);
    playSound('add');
    showToastMessage(`"${trimmed}" agregado`);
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
      savedBy: settings.userName || 'Equipo',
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
    showToastMessage('Registro eliminado');
  };

  const handleReset = (keepSobra) => {
    setItems(prev =>
      prev.map(item => {
        if (keepSobra && item.status === 'sobra') {
          return { ...item, price: '' };
        }
        return { ...item, status: 'none', qty: '', price: '', note: '', updatedBy: '' };
      })
    );
    setShowResetModal(false);
    playSound('reset');
    showToastMessage(keepSobra ? 'Lista reiniciada (se mantuvo lo que sobra)' : 'Lista limpia para nueva jornada');
  };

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
    showToastMessage('Mensaje copiado');
    setTimeout(() => setCopied(false), 2000);
  };

  const openWhatsAppPreview = (mode) => {
    playSound('click');
    setWaMode(mode);
    setShowWaModal(true);
  };

  useEffect(() => {
    if (showChat && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, chatTyping, showChat]);

  const handleFaqSelect = (faq) => {
    playSound('falta');
    const userMsg = { id: 'u_' + Date.now(), sender: 'user', text: faq.shortLabel };
    setChatMessages(prev => [...prev, userMsg]);
    setChatTyping(true);
    setTimeout(() => {
      setChatTyping(false);
      playSound('comprado');
      setChatMessages(prev => [
        ...prev,
        {
          id: 'b_' + Date.now(),
          sender: 'bot',
          text: faq.answer,
          actionLabel: faq.actionLabel,
          actionType: faq.actionType
        }
      ]);
    }, 340);
  };

  const handleChatFreeSubmit = (e) => {
    e.preventDefault();
    const q = chatInput.trim();
    if (!q) return;
    setChatInput('');
    playSound('falta');
    setChatMessages(prev => [...prev, { id: 'u_' + Date.now(), sender: 'user', text: q }]);
    setChatTyping(true);
    const lower = q.toLowerCase();
    const matched = FAQ_OPTIONS.find(f => f.keywords.some(k => lower.includes(k)));
    setTimeout(() => {
      setChatTyping(false);
      playSound('comprado');
      if (matched) {
        setChatMessages(prev => [
          ...prev,
          {
            id: 'b_' + Date.now(),
            sender: 'bot',
            text: matched.answer,
            actionLabel: matched.actionLabel,
            actionType: matched.actionType
          }
        ]);
      } else {
        setChatMessages(prev => [
          ...prev,
          {
            id: 'b_' + Date.now(),
            sender: 'bot',
            text: 'No entendí bien esa duda, pero aquí tienes las opciones rápidas que más usan en el local 👇. Toca cualquiera y te guío al toque.'
          }
        ]);
      }
    }, 380);
  };

  const handleChatAction = (actionType) => {
    playSound('click');
    setShowChat(false);
    if (actionType === 'tab_lista') setActiveTab('lista');
    else if (actionType === 'tab_mercado') setActiveTab('mercado');
    else if (actionType === 'tab_ajustes') setActiveTab('ajustes');
    else if (actionType === 'open_wa') openWhatsAppPreview('lista');
    else if (actionType === 'install') handleInstallApp();
    else if (actionType === 'open_add') setShowAddModal(true);
  };

  const renderChatText = (text) => {
    return text.split('\n').map((line, idx) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={idx} className={idx > 0 ? 'mt-1' : ''}>
          {parts.map((part, pIdx) =>
            part.startsWith('**') && part.endsWith('**') ? (
              <strong key={pIdx} className="font-extrabold">
                {part.slice(2, -2)}
              </strong>
            ) : (
              <span key={pIdx}>{part}</span>
            )
          )}
        </p>
      );
    });
  };

  // Theme helper classes
  const pageBg = dark ? 'bg-[#07141F] text-slate-100' : 'bg-[#F3F6F9] text-slate-900';
  const cardBg = dark ? 'bg-[#0E2233] border-slate-700/70' : 'bg-white border-slate-200/90';
  const inputBg = dark
    ? 'bg-[#091826] border-slate-700 text-slate-100 placeholder-slate-500'
    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400';

  return (
    <div className={`min-h-screen ${pageBg} pb-36 font-sans transition-colors duration-200`}>
      <style>{MOTION_STYLES}</style>
      {/* Sleek Native Mobile App Header (zero truncation!) */}
      <header className="bg-gradient-to-br from-[#071926] via-[#0B2538] to-[#123D59] text-white shadow-lg sticky top-0 z-30">
        <div className="max-w-3xl mx-auto px-4 pt-3 pb-3">
          <div className="flex items-center justify-between gap-2">
            {/* Brand Title */}
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={MASCOT_IMG}
                alt="Bebé Cangrejo"
                className="w-10 h-10 rounded-2xl object-cover shadow-md ring-2 ring-[#FF7A52]/70 shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h1 className="text-base sm:text-lg font-black tracking-tight leading-none truncate">
                    <span className="hidden sm:inline text-white/90 font-bold">CEVICHERÍA </span>
                    <span className="text-[#FF7A52]">BEBÉ CANGREJO</span>
                  </h1>
                </div>
                <div className="flex items-center gap-2 mt-1 text-[11px] text-sky-200/90">
                  <span className="capitalize">{getTodayLabel()}</span>
                  {hasSupabaseConfig ? (
                    <button
                      type="button"
                      onClick={handleSupabasePull}
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px] cursor-pointer"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${syncStatus === 'error' ? 'bg-rose-400' : 'bg-emerald-400 animate-pulse'}`} />
                      <span>{syncBusy ? 'Sync...' : 'En vivo'}</span>
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-white/10 text-sky-200 font-semibold text-[10px]">
                      Local
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Clean 4-Action Toolbar */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }));
                }}
                title={dark ? 'Modo día' : 'Modo madrugada (oscuro)'}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-100 transition cursor-pointer"
              >
                {dark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = !settings.soundEnabled;
                  setSettings(prev => ({ ...prev, soundEnabled: next }));
                  if (next) setTimeout(() => playSound('comprado'), 30);
                }}
                title={settings.soundEnabled ? 'Silenciar' : 'Activar sonidos'}
                className={`p-2 rounded-xl transition cursor-pointer ${
                  settings.soundEnabled ? 'bg-white/15 text-amber-300' : 'bg-white/5 text-slate-400'
                }`}
              >
                {settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={handleShareAppLink}
                title="Compartir link"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-100 transition cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                title="Nuevo insumo"
                className="inline-flex items-center gap-1 bg-gradient-to-r from-[#FF7A52] to-[#E85226] hover:brightness-110 text-white text-xs font-extrabold px-2.5 sm:px-3 py-2 rounded-xl shadow-md transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Nuevo</span>
              </button>
            </div>
          </div>

          {/* Sleek Live Progress & Spending Pill */}
          <div className="mt-3 bg-white/10 backdrop-blur-xs rounded-2xl p-2.5 border border-white/10">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <div className="flex items-center gap-2 text-sky-100">
                <span className="font-semibold">
                  Compra:{' '}
                  <strong className="text-white">
                    {stats.comprado}/{stats.activeTotal}
                  </strong>
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-white/10 text-sky-200 font-bold">
                  {stats.progressPct}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-black text-amber-300 tracking-tight">
                  S/ {formatCurrency(stats.totalSpent)}
                </span>
                <button
                  type="button"
                  onClick={() => setShowResetModal(true)}
                  title="Reiniciar jornada"
                  className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-sky-100 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="w-full h-2 bg-slate-950/50 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#FF7A52] via-amber-400 to-emerald-400 bc-shimmer rounded-full transition-all duration-500"
                style={{ width: `${stats.progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* PWA Install Banner */}
      {!isStandalone && showInstallBanner && (
        <div className="max-w-3xl mx-auto px-4 pt-3">
          <div className="bg-gradient-to-r from-[#0E2D45] to-[#17486B] text-white rounded-2xl p-3 shadow-md border border-sky-400/20 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#F0643B] flex items-center justify-center shrink-0 shadow-sm">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold leading-tight truncate">
                  Instala Bebé Cangrejo en tu celular
                </p>
                <p className="text-[11px] text-sky-200/90 truncate">
                  Ábrela en pantalla completa sin navegador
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
        {/* TAB 1: CATÁLOGO */}
        {activeTab === 'lista' && (
          <>
            {/* Ultra-Realistic Gourmet Visual Hero Card */}
            <div className="relative rounded-3xl overflow-hidden shadow-md mb-4 border border-white/15 bg-[#071926] bc-pop-in">
              <img
                src={HERO_IMG}
                alt="Insumos frescos de Cevichería Bebé Cangrejo"
                className="w-full h-36 sm:h-44 object-cover object-right opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#071926] via-[#071926]/85 to-transparent" />
              <div className="absolute inset-0 p-4 flex flex-col justify-between">
                <div className="max-w-[68%]">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF7A52]/20 border border-[#FF7A52]/40 text-[#FF9B7B] text-[10px] font-extrabold uppercase tracking-wider">
                    ✨ Lista Compartida
                  </span>
                  <h2 className="text-white text-base sm:text-lg font-black leading-tight mt-1.5">
                    ¡Hola, {settings.userName || 'Equipo'}!
                  </h2>
                  <p className="text-sky-100/85 text-[11px] sm:text-xs mt-0.5 leading-snug">
                    Marca qué falta o sobra hoy y anota precios reales en el mercado.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setActiveTab('mercado');
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FF7A52] hover:bg-[#e85d34] text-white text-[11px] font-extrabold shadow-sm transition active:scale-95 cursor-pointer"
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>Modo Mercado ({stats.falta})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSound('falta');
                      setShowChat(true);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-xs text-white text-[11px] font-bold border border-white/15 transition active:scale-95 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-amber-300" />
                    <span>¿Cómo se usa?</span>
                  </button>
                </div>
              </div>
            </div>
            {/* Status Filter Cards */}
            <div className="grid grid-cols-3 gap-2 mb-3.5">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setStatusFilter(statusFilter === 'falta' ? 'all' : 'falta');
                }}
                className={`rounded-2xl px-3 py-2.5 text-left transition-all border cursor-pointer ${
                  statusFilter === 'falta'
                    ? 'bg-rose-600 text-white border-rose-500 shadow-md scale-[1.01]'
                    : `${cardBg} hover:border-rose-400/60`
                }`}
              >
                <div className={`text-[11px] font-bold ${statusFilter === 'falta' ? 'text-rose-100' : 'text-rose-500'}`}>
                  Falta comprar
                </div>
                <div className="text-xl font-black leading-tight mt-0.5">{stats.falta}</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setStatusFilter(statusFilter === 'comprado' ? 'all' : 'comprado');
                }}
                className={`rounded-2xl px-3 py-2.5 text-left transition-all border cursor-pointer ${
                  statusFilter === 'comprado'
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-md scale-[1.01]'
                    : `${cardBg} hover:border-emerald-400/60`
                }`}
              >
                <div className={`text-[11px] font-bold ${statusFilter === 'comprado' ? 'text-emerald-100' : 'text-emerald-500'}`}>
                  Comprado
                </div>
                <div className="text-xl font-black leading-tight mt-0.5">{stats.comprado}</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setStatusFilter(statusFilter === 'sobra' ? 'all' : 'sobra');
                }}
                className={`rounded-2xl px-3 py-2.5 text-left transition-all border cursor-pointer ${
                  statusFilter === 'sobra'
                    ? 'bg-sky-600 text-white border-sky-500 shadow-md scale-[1.01]'
                    : `${cardBg} hover:border-sky-400/60`
                }`}
              >
                <div className={`text-[11px] font-bold ${statusFilter === 'sobra' ? 'text-sky-100' : 'text-sky-500'}`}>
                  Hay / Sobra
                </div>
                <div className="text-xl font-black leading-tight mt-0.5">{stats.sobra}</div>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative mb-3">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar insumo (limón, pota, táper, yuyo...)"
                className={`w-full pl-10 pr-9 py-2.5 border rounded-2xl text-sm shadow-xs focus:outline-none focus:ring-2 focus:ring-[#FF7A52]/30 ${inputBg}`}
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

            {/* Category Pills + Frecuentes */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-[#FF7A52] text-white border-[#FF7A52] shadow-xs'
                    : `${cardBg} ${dark ? 'text-slate-300' : 'text-slate-600'}`
                }`}
              >
                Todas ({items.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveCategory('favs')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition cursor-pointer ${
                  activeCategory === 'favs'
                    ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                    : `${cardBg} ${dark ? 'text-amber-300' : 'text-amber-700'}`
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Claves</span>
              </button>

              {CATEGORIES.map(cat => {
                const pendingCount = stats.byCategoryFalta[cat.id] || 0;
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition cursor-pointer ${
                      isActive
                        ? 'bg-[#0B2538] text-white border-sky-400/40 shadow-xs'
                        : `${cardBg} ${dark ? 'text-slate-200' : 'text-slate-700'}`
                    }`}
                  >
                    <span>{cat.emoji}</span>
                    <span>{cat.label}</span>
                    {pendingCount > 0 && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                          isActive ? 'bg-[#FF7A52] text-white' : 'bg-rose-500 text-white'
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
              <div className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs mb-3 ${dark ? 'bg-slate-800 text-slate-200' : 'bg-slate-200/80 text-slate-700'}`}>
                <span>
                  Mostrando:{' '}
                  <strong className="uppercase">
                    {statusFilter === 'falta' ? 'Falta comprar' : statusFilter === 'comprado' ? 'Comprados' : 'Hay / Sobra'}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => setStatusFilter('all')}
                  className="text-[#FF7A52] font-extrabold underline cursor-pointer"
                >
                  Ver todos
                </button>
              </div>
            )}

            {/* Catalog Items */}
            {groupedItems.length === 0 ? (
              <div className={`rounded-2xl border p-8 text-center ${cardBg}`}>
                <ShoppingCart className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <p className="text-sm font-bold">No hay insumos en esta vista</p>
                <p className="text-xs opacity-70 mt-1">
                  Quita el filtro o agrega un insumo nuevo arriba.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('all');
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-3 text-xs font-extrabold text-[#FF7A52] hover:underline cursor-pointer"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {groupedItems.map(group => (
                  <section key={group.id} className="space-y-2">
                    <h2 className={`text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 px-1 ${dark ? 'text-sky-300' : 'text-slate-600'}`}>
                      <span className="text-base">{group.emoji}</span>
                      <span>{group.fullLabel}</span>
                      <span className="opacity-60 font-semibold">({group.items.length})</span>
                    </h2>

                    <div className={`rounded-2xl border shadow-xs divide-y overflow-hidden ${cardBg} ${dark ? 'divide-slate-800' : 'divide-slate-100'}`}>
                      {group.items.map(item => {
                        const isFalta = item.status === 'falta';
                        const isSobra = item.status === 'sobra';
                        const isComprado = item.status === 'comprado';
                        const showInputs = isFalta || isComprado || isSobra;

                        const rowTint = isComprado
                          ? dark ? 'bg-emerald-950/40' : 'bg-emerald-50/70'
                          : isFalta
                          ? dark ? 'bg-rose-950/35' : 'bg-rose-50/60'
                          : isSobra
                          ? dark ? 'bg-sky-950/35' : 'bg-sky-50/60'
                          : '';

                        return (
                          <div key={item.id} className={`p-3.5 transition-colors ${rowTint}`}>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                              <div className="flex items-start justify-between gap-2 min-w-0 flex-1">
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <button
                                      type="button"
                                      onClick={() => toggleFav(item.id)}
                                      title="Marcar como clave"
                                      className="cursor-pointer shrink-0"
                                    >
                                      <Star
                                        className={`w-3.5 h-3.5 ${
                                          item.fav ? 'fill-amber-400 text-amber-400' : 'text-slate-400/60'
                                        }`}
                                      />
                                    </button>
                                    <span
                                      className={`text-sm font-bold leading-snug ${
                                        isComprado
                                          ? 'line-through text-emerald-500'
                                          : dark
                                          ? 'text-slate-100'
                                          : 'text-slate-800'
                                      }`}
                                    >
                                      {item.name}
                                    </span>
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold ${dark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                                      {item.unit}
                                    </span>
                                  </div>
                                  {item.updatedBy && (
                                    <p className={`text-[10px] mt-0.5 ml-5 font-medium ${dark ? 'text-sky-300/80' : 'text-slate-500'}`}>
                                      👤 {item.updatedBy}
                                    </p>
                                  )}
                                </div>

                                {item.custom && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteCustom(item.id, item.name)}
                                    className="p-1 text-slate-400 hover:text-rose-500 sm:hidden cursor-pointer"
                                    title="Eliminar"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>

                              {/* Big Tap Buttons */}
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => toggleStatus(item.id, 'falta')}
                                  className={`flex-1 sm:flex-none px-3 py-2 rounded-xl text-xs font-extrabold border transition active:scale-95 cursor-pointer ${
                                    isFalta
                                      ? 'bg-rose-600 text-white border-rose-500 shadow-sm'
                                      : dark
                                      ? 'bg-[#091826] text-slate-300 border-slate-700 hover:border-rose-500'
                                      : 'bg-white text-slate-600 border-slate-200 hover:border-rose-300 hover:text-rose-700'
                                  }`}
                                >
                                  Falta
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleStatus(item.id, 'sobra')}
                                  className={`flex-1 sm:flex-none px-3 py-2 rounded-xl text-xs font-extrabold border transition active:scale-95 cursor-pointer ${
                                    isSobra
                                      ? 'bg-sky-600 text-white border-sky-500 shadow-sm'
                                      : dark
                                      ? 'bg-[#091826] text-slate-300 border-slate-700 hover:border-sky-500'
                                      : 'bg-white text-slate-600 border-slate-200 hover:border-sky-300 hover:text-sky-700'
                                  }`}
                                >
                                  Hay
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleStatus(item.id, 'comprado')}
                                  className={`flex-1 sm:flex-none px-3 py-2 rounded-xl text-xs font-extrabold border transition active:scale-95 cursor-pointer ${
                                    isComprado
                                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                                      : dark
                                      ? 'bg-[#091826] text-slate-300 border-slate-700 hover:border-emerald-500'
                                      : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300 hover:text-emerald-700'
                                  }`}
                                >
                                  Comprado
                                </button>

                                {item.custom && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteCustom(item.id, item.name)}
                                    className="hidden sm:inline-flex p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                                    title="Eliminar insumo"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </div>

                            {/* Variable Qty, Real Price & Note */}
                            {showInputs && (
                              <div className={`mt-3 pt-2.5 border-t grid grid-cols-2 sm:grid-cols-3 gap-2 ${dark ? 'border-slate-700/60' : 'border-slate-200/70'}`}>
                                {(isFalta || isComprado) && (
                                  <>
                                    <div>
                                      <label className="block text-[10px] font-bold uppercase tracking-wide opacity-70 mb-1">
                                        Cantidad ({item.unit})
                                      </label>
                                      <input
                                        type="text"
                                        value={item.qty}
                                        onChange={(e) => updateItem(item.id, { qty: e.target.value })}
                                        placeholder={`Ej: 3 ${item.unit}`}
                                        className={`w-full px-2.5 py-2 text-xs border rounded-xl focus:outline-none focus:border-[#FF7A52] ${inputBg}`}
                                      />
                                    </div>

                                    <div>
                                      <label className="block text-[10px] font-bold uppercase tracking-wide text-emerald-500 mb-1">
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
                                        className={`w-full px-2.5 py-2 text-xs font-extrabold border rounded-xl focus:outline-none focus:border-emerald-500 ${inputBg}`}
                                      />
                                    </div>
                                  </>
                                )}

                                <div className={isSobra ? 'col-span-2 sm:col-span-3' : 'col-span-2 sm:col-span-1'}>
                                  <label className="block text-[10px] font-bold uppercase tracking-wide opacity-70 mb-1">
                                    {isSobra ? '¿Cuánto sobra? (opcional)' : 'Nota (opcional)'}
                                  </label>
                                  <input
                                    type="text"
                                    value={item.note}
                                    onChange={(e) => updateItem(item.id, { note: e.target.value })}
                                    placeholder={isSobra ? 'Ej: queda medio saco' : 'Ej: puesto 12 / fresco'}
                                    className={`w-full px-2.5 py-2 text-xs border rounded-xl focus:outline-none focus:border-[#FF7A52] ${inputBg}`}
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

        {/* TAB 2: MODO MERCADO */}
        {activeTab === 'mercado' && (
          <div className="space-y-4">
            {marketItems.pending.length === 0 && marketItems.done.length === 0 ? (
              <div className={`rounded-2xl border p-8 text-center ${cardBg}`}>
                <Store className="w-12 h-12 text-[#FF7A52] mx-auto mb-3 opacity-85" />
                <h2 className="text-base font-extrabold">Tu lista de mercado está vacía</h2>
                <p className="text-xs opacity-75 mt-1 max-w-sm mx-auto">
                  Marca como <strong>"Falta"</strong> en el Catálogo lo que necesitan hoy. Aquí verás tarjetas grandes listas para tachar con una mano mientras compras.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('lista')}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-[#FF7A52] text-white text-xs font-extrabold shadow-sm cursor-pointer"
                >
                  Ir al Catálogo
                </button>
              </div>
            ) : (
              <>
                <section className="space-y-2.5">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-rose-500 px-1">
                    🔴 Por comprar ahora ({marketItems.pending.length})
                  </h2>

                  {marketItems.pending.length === 0 ? (
                    <div className={`rounded-2xl border p-5 text-center ${dark ? 'bg-emerald-950/40 border-emerald-800' : 'bg-emerald-50 border-emerald-200'}`}>
                      <CheckCircle2 className="w-9 h-9 text-emerald-500 mx-auto mb-1.5" />
                      <p className="text-sm font-extrabold text-emerald-500">¡Todo comprado!</p>
                      <p className="text-xs opacity-80 mt-0.5">Ya puedes enviar el cierre al grupo de WhatsApp.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {marketItems.pending.map(item => {
                        const cat = CATEGORIES.find(c => c.id === item.category);
                        return (
                          <div
                            key={item.id}
                            className={`rounded-2xl border-2 p-4 shadow-sm space-y-3 ${
                              dark ? 'bg-[#0E2233] border-rose-500/40' : 'bg-white border-rose-200'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 text-[11px] font-bold opacity-70">
                                  <span>{cat?.emoji} {cat?.label}</span>
                                  {item.updatedBy && <span>• 👤 {item.updatedBy}</span>}
                                </div>
                                <h3 className="text-base font-extrabold leading-snug mt-0.5">
                                  {item.name}
                                </h3>
                                {item.note && (
                                  <p className="text-xs text-amber-600 dark:text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-lg inline-block mt-1">
                                    📝 {item.note}
                                  </p>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleStatus(item.id, 'comprado')}
                                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs font-black shadow-md transition cursor-pointer"
                              >
                                <Check className="w-4 h-4" />
                                <span>Listo</span>
                              </button>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                              <div>
                                <label className="block text-[10px] font-bold uppercase opacity-70 mb-1">
                                  Cantidad ({item.unit})
                                </label>
                                <input
                                  type="text"
                                  value={item.qty}
                                  onChange={(e) => updateItem(item.id, { qty: e.target.value })}
                                  placeholder={`Ej: 5 ${item.unit}`}
                                  className={`w-full px-3 py-2.5 text-sm border rounded-xl focus:outline-none focus:border-[#FF7A52] ${inputBg}`}
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold uppercase text-emerald-500 mb-1">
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
                                  className={`w-full px-3 py-2.5 text-sm font-black border rounded-xl focus:outline-none focus:border-emerald-500 ${inputBg}`}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>

                {marketItems.done.length > 0 && (
                  <section className="space-y-2 pt-2">
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-emerald-500 px-1">
                      ✅ Ya comprados ({marketItems.done.length})
                    </h2>
                    <div className={`rounded-2xl border divide-y overflow-hidden ${cardBg} ${dark ? 'divide-slate-800' : 'divide-slate-100'}`}>
                      {marketItems.done.map(item => (
                        <div key={item.id} className="p-3.5 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-emerald-500 line-through truncate">
                              {item.name}
                            </p>
                            <p className="text-xs opacity-80">
                              {item.qty ? `${item.qty} • ` : ''}
                              <strong className="text-emerald-500">
                                {item.price ? `S/ ${formatCurrency(item.price)}` : 'Sin precio'}
                              </strong>
                              {item.updatedBy ? ` • 👤 ${item.updatedBy}` : ''}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleStatus(item.id, 'falta')}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer shrink-0 ${inputBg}`}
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
            <div className="grid grid-cols-2 gap-3">
              <div className={`rounded-2xl border p-4 shadow-xs ${cardBg}`}>
                <div className="text-xs font-bold opacity-70">Gasto de hoy</div>
                <div className="text-2xl font-black text-[#FF7A52] mt-1">
                  S/ {formatCurrency(stats.totalSpent)}
                </div>
                <div className="text-[11px] text-emerald-500 font-bold mt-0.5">
                  {stats.comprado} comprados
                </div>
              </div>

              <div className={`rounded-2xl border p-4 shadow-xs flex flex-col justify-between ${cardBg}`}>
                <div>
                  <div className="text-xs font-bold opacity-70">Archivar jornada</div>
                  <p className="text-[11px] opacity-65 mt-0.5">
                    Guarda el gasto para comparar fines de semana.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveToHistory}
                  className="mt-2.5 inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Guardar hoy</span>
                </button>
              </div>
            </div>

            <div className={`rounded-2xl border p-4 shadow-xs ${cardBg}`}>
              <h2 className="text-sm font-extrabold mb-3 flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-[#FF7A52]" />
                <span>Gasto por zona (S/)</span>
              </h2>
              {stats.totalSpent === 0 ? (
                <p className="text-xs opacity-65 py-8 text-center">
                  Ingresa precios reales en S/ a tus productos para ver el gráfico de gastos.
                </p>
              ) : (
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.chartData} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: dark ? '#cbd5e1' : '#475569' }} />
                      <YAxis tick={{ fontSize: 11, fill: dark ? '#94a3b8' : '#64748b' }} />
                      <Tooltip
                        formatter={(value) => [`S/ ${formatCurrency(value)}`, 'Gastado']}
                        contentStyle={{
                          borderRadius: '12px',
                          fontSize: '12px',
                          backgroundColor: dark ? '#0E2233' : '#ffffff',
                          borderColor: dark ? '#334155' : '#e2e8f0',
                          color: dark ? '#f8fafc' : '#0f172a'
                        }}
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

            <div className={`rounded-2xl border p-4 shadow-xs ${cardBg}`}>
              <h2 className="text-sm font-extrabold mb-3 flex items-center gap-1.5">
                <History className="w-4 h-4 text-sky-500" />
                <span>Historial ({history.length})</span>
              </h2>

              {history.length === 0 ? (
                <p className="text-xs opacity-65 text-center py-6">
                  Aún no hay jornadas guardadas. Pulsa <strong>"Guardar hoy"</strong> al terminar tus compras.
                </p>
              ) : (
                <div className={`divide-y ${dark ? 'divide-slate-800' : 'divide-slate-100'}`}>
                  {history.map(h => (
                    <div key={h.id} className="py-3 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold capitalize">{h.date}</p>
                        <p className="text-[11px] opacity-65">
                          {h.count} insumos {h.savedBy ? `• por ${h.savedBy}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-black text-emerald-500">
                          S/ {formatCurrency(h.total)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteHistory(h.id)}
                          className="p-1.5 opacity-60 hover:text-rose-500 cursor-pointer"
                          title="Eliminar"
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

        {/* TAB 4: EQUIPO Y AJUSTES */}
        {activeTab === 'ajustes' && (
          <div className="space-y-4">
            {/* Family Member Name Card */}
            <div className={`rounded-2xl border p-4 shadow-xs space-y-3 ${cardBg}`}>
              <h2 className="text-sm font-extrabold flex items-center gap-2">
                <Users className="w-4 h-4 text-[#FF7A52]" />
                <span>¿Quién usa este celular?</span>
              </h2>
              <p className="text-xs opacity-70">
                Tu nombre aparecerá junto a los insumos que marques como <strong>Falta</strong> o <strong>Comprado</strong> para que todos los hermanos sepan quién pidió qué.
              </p>
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <input
                  type="text"
                  value={settings.userName}
                  onChange={(e) => setSettings(prev => ({ ...prev, userName: e.target.value }))}
                  placeholder="Tu nombre (ej. Alex, Luis, Carlos...)"
                  className={`w-full px-3 py-2 text-sm font-bold border rounded-xl focus:outline-none focus:border-[#FF7A52] ${inputBg}`}
                />
              </div>
            </div>

            {/* WhatsApp Destination Card */}
            <div className={`rounded-2xl border p-4 shadow-xs space-y-3 ${cardBg}`}>
              <h2 className="text-sm font-extrabold flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-500" />
                <span>Envío por WhatsApp</span>
              </h2>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.chooseChatInWhatsApp}
                  onChange={(e) =>
                    setSettings(prev => ({ ...prev, chooseChatInWhatsApp: e.target.checked }))
                  }
                  className="mt-1 rounded border-slate-400"
                />
                <span className="text-xs leading-relaxed">
                  <strong>Elegir chat o grupo al abrir WhatsApp</strong> (recomendado para mandar al grupo con tus hermanos).
                </span>
              </label>

              {!settings.chooseChatInWhatsApp && (
                <div>
                  <label className="block text-xs font-bold opacity-75 mb-1">
                    Número directo de WhatsApp (con 51)
                  </label>
                  <input
                    type="tel"
                    value={settings.whatsappNumber}
                    onChange={(e) =>
                      setSettings(prev => ({ ...prev, whatsappNumber: e.target.value }))
                    }
                    placeholder="51943534956"
                    className={`w-full px-3 py-2 text-sm border rounded-xl focus:outline-none focus:border-emerald-500 ${inputBg}`}
                  />
                </div>
              )}
            </div>

            {/* Cloud Sync Status Card */}
            <div className={`rounded-2xl border p-4 shadow-xs space-y-3 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-sky-500" />
                  <span>Sincronización en vivo</span>
                </h2>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${hasSupabaseConfig ? 'bg-emerald-500/20 text-emerald-500' : 'bg-slate-500/20 text-slate-400'}`}>
                  {hasSupabaseConfig ? 'Conectado' : 'Solo local'}
                </span>
              </div>
              <p className="text-xs opacity-70">
                {hasSupabaseConfig
                  ? 'Todos los celulares con este link comparten la misma lista automáticamente cada pocos segundos.'
                  : 'Actualmente guarda en este celular. Puedes conectar Supabase abajo si deseas sincronizar varios equipos.'}
              </p>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={syncBusy}
                  onClick={handleSupabasePush}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-extrabold cursor-pointer"
                >
                  <CloudUpload className="w-4 h-4" />
                  <span>Guardar ahora</span>
                </button>
                <button
                  type="button"
                  disabled={syncBusy}
                  onClick={handleSupabasePull}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-extrabold cursor-pointer"
                >
                  <CloudDownload className="w-4 h-4" />
                  <span>Recargar nube</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowSettingsModal(true)}
                className="text-xs font-bold text-[#FF7A52] hover:underline cursor-pointer"
              >
                Configuración avanzada de Supabase
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Floating WhatsApp Quick Bar + Native Bottom Tab Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30">
        {/* Compact WhatsApp Action Strip */}
        {(activeTab === 'lista' || activeTab === 'mercado') && (
          <div className="max-w-3xl mx-auto px-4 pb-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => openWhatsAppPreview('lista')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#0B2538] hover:bg-[#143952] text-white text-xs font-extrabold py-2.5 px-3 rounded-2xl shadow-lg border border-sky-400/20 transition active:scale-95 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#FF7A52] shrink-0" />
              <span className="truncate">Lista WhatsApp ({stats.falta})</span>
            </button>

            <button
              type="button"
              onClick={() => openWhatsAppPreview('cierre')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold py-2.5 px-3 rounded-2xl shadow-lg transition active:scale-95 cursor-pointer"
            >
              <Receipt className="w-4 h-4 shrink-0" />
              <span className="truncate">Cierre S/ {formatCurrency(stats.totalSpent)}</span>
            </button>
          </div>
        )}

        {/* Native Bottom Navigation */}
        <nav className={`border-t backdrop-blur-md ${dark ? 'bg-[#081724]/95 border-slate-800' : 'bg-white/95 border-slate-200'}`}>
          <div className="max-w-3xl mx-auto grid grid-cols-4 px-2 py-1.5">
            {[
              { id: 'lista', label: 'Catálogo', icon: ClipboardList },
              { id: 'mercado', label: 'Mercado', icon: Store, badge: stats.falta },
              { id: 'resumen', label: 'Resumen', icon: BarChart3 },
              { id: 'ajustes', label: 'Equipo', icon: Settings }
            ].map(tab => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setActiveTab(tab.id);
                  }}
                  className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl transition cursor-pointer ${
                    active
                      ? 'text-[#FF7A52]'
                      : dark
                      ? 'text-slate-400 hover:text-slate-200'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <div className="relative">
                    <Icon className="w-5 h-5" />
                    {tab.badge > 0 && (
                      <span className="absolute -top-1.5 -right-2.5 px-1.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-rose-600 text-white text-[10px] font-black">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className={`text-[10px] mt-0.5 ${active ? 'font-extrabold' : 'font-semibold'}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Add Custom Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className={`rounded-2xl w-full max-w-md shadow-2xl overflow-hidden border ${cardBg}`}>
            <div className="bg-[#0B2538] text-white px-4 py-3 flex items-center justify-between">
              <h3 className="font-extrabold text-sm">Agregar nuevo insumo</h3>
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
                <label className="block text-xs font-bold opacity-80 mb-1">Nombre del producto</label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ej: Conchas pala, salsa tártara..."
                  className={`w-full px-3 py-2 text-sm border rounded-xl focus:outline-none focus:border-[#FF7A52] ${inputBg}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold opacity-80 mb-1">Zona</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className={`w-full px-3 py-2 text-sm border rounded-xl focus:outline-none focus:border-[#FF7A52] ${inputBg}`}
                  >
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.emoji} {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold opacity-80 mb-1">Unidad</label>
                  <input
                    type="text"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    placeholder="kg, bolsa, unid..."
                    className={`w-full px-3 py-2 text-sm border rounded-xl focus:outline-none focus:border-[#FF7A52] ${inputBg}`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold opacity-80 mb-1">Estado inicial</label>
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
                          ? 'bg-[#FF7A52] text-white border-[#FF7A52]'
                          : inputBg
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
                  className="px-4 py-2 rounded-xl text-xs font-bold opacity-75 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-extrabold bg-[#FF7A52] hover:bg-[#e55a30] text-white cursor-pointer"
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
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className={`rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[88vh] border ${cardBg}`}>
            <div className="bg-[#0B2538] text-white px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-emerald-400" />
                <h3 className="font-extrabold text-sm">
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

            <div className={`p-3 border-b flex gap-2 shrink-0 ${dark ? 'bg-[#091826] border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
              <button
                type="button"
                onClick={() => setWaMode('lista')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  waMode === 'lista' ? 'bg-[#FF7A52] text-white shadow-xs' : 'opacity-65'
                }`}
              >
                📋 Lista de faltantes
              </button>
              <button
                type="button"
                onClick={() => setWaMode('cierre')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  waMode === 'cierre' ? 'bg-emerald-600 text-white shadow-xs' : 'opacity-65'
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

            <div className={`p-3 border-t space-y-2 shrink-0 ${dark ? 'bg-[#0E2233] border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center justify-between text-[11px] opacity-75 px-1">
                <span>
                  Destino:{' '}
                  <strong>
                    {settings.chooseChatInWhatsApp || !settings.whatsappNumber
                      ? 'Elegir grupo/chat en WhatsApp'
                      : `+${settings.whatsappNumber}`}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setShowWaModal(false);
                    setActiveTab('ajustes');
                  }}
                  className="text-[#FF7A52] font-bold hover:underline cursor-pointer"
                >
                  Cambiar
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopyText}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${inputBg}`}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copiado' : 'Copiar'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar a WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Advanced Supabase Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className={`rounded-2xl w-full max-w-md shadow-2xl overflow-hidden border ${cardBg}`}>
            <div className="bg-[#0B2538] text-white px-4 py-3 flex items-center justify-between">
              <h3 className="font-extrabold text-sm">Supabase Avanzado</h3>
              <button
                type="button"
                onClick={() => setShowSettingsModal(false)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <p className="text-[11px] opacity-75">
                Déjalo vacío si tu app ya viene conectada a la nube por defecto. Solo llena esto si quieres cambiar a otro proyecto de Supabase.
              </p>
              <div>
                <label className="block text-[11px] font-bold opacity-80 mb-1">Project URL</label>
                <input
                  type="url"
                  value={settings.supabaseUrl}
                  onChange={(e) => setSettings(prev => ({ ...prev, supabaseUrl: e.target.value }))}
                  placeholder="https://tuproyecto.supabase.co"
                  className={`w-full px-3 py-2 text-xs border rounded-xl ${inputBg}`}
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold opacity-80 mb-1">Publishable / Anon Key</label>
                <input
                  type="password"
                  value={settings.supabaseKey}
                  onChange={(e) => setSettings(prev => ({ ...prev, supabaseKey: e.target.value }))}
                  placeholder="sb_publishable_..."
                  className={`w-full px-3 py-2 text-xs border rounded-xl ${inputBg}`}
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowSettingsModal(false);
                  showToastMessage('Configuración guardada');
                }}
                className="w-full py-2.5 rounded-xl bg-[#0B2538] text-white text-xs font-extrabold cursor-pointer"
              >
                Listo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className={`rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden border ${cardBg}`}>
            <div className="bg-[#0B2538] text-white px-4 py-3 flex items-center justify-between">
              <h3 className="font-extrabold text-sm">Nueva jornada de compras</h3>
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <p className="text-xs opacity-75 leading-relaxed">
                Limpia los estados y precios del día para empezar una nueva compra. Tus productos agregados y el historial se mantienen intactos.
              </p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleReset(true)}
                  className="w-full py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-extrabold cursor-pointer"
                >
                  Limpiar compras y mantener "Hay / Sobra"
                </button>
                <button
                  type="button"
                  onClick={() => handleReset(false)}
                  className="w-full py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold cursor-pointer"
                >
                  Limpiar absolutamente todo
                </button>
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold border cursor-pointer ${inputBg}`}
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Install Guide Modal */}
      {showIosModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className={`rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden border ${cardBg}`}>
            <div className="bg-[#0B2538] text-white px-4 py-3 flex items-center justify-between">
              <h3 className="font-extrabold text-sm flex items-center gap-1.5">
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
            <div className="p-4 space-y-3 text-xs leading-relaxed">
              {isIos ? (
                <>
                  <p className="font-extrabold">En iPhone / Safari:</p>
                  <ol className="list-decimal pl-4 space-y-1.5 opacity-85">
                    <li>Toca <strong>Compartir</strong> (cuadrado con flecha hacia arriba).</li>
                    <li>Elige <strong>Agregar a inicio</strong>.</li>
                    <li>Toca <strong>Agregar</strong> y listo.</li>
                  </ol>
                </>
              ) : (
                <>
                  <p className="font-extrabold">En Android / Chrome:</p>
                  <ol className="list-decimal pl-4 space-y-1.5 opacity-85">
                    <li>Toca los tres puntos (<strong>⋮</strong>) arriba a la derecha.</li>
                    <li>Elige <strong>Instalar aplicación</strong> o <strong>Agregar a la pantalla principal</strong>.</li>
                    <li>Confirma en <strong>Instalar</strong>.</li>
                  </ol>
                </>
              )}
              <button
                type="button"
                onClick={() => setShowIosModal(false)}
                className="w-full py-2.5 rounded-xl bg-[#FF7A52] text-white text-xs font-extrabold cursor-pointer mt-2"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating 3D Cangrejito Assistant Button (with Motion Design) */}
      {!showChat && (
        <button
          type="button"
          onClick={() => {
            playSound('falta');
            setShowChat(true);
          }}
          title="Asistente Cangrejito (Ayuda)"
          className="fixed right-4 bottom-28 sm:bottom-28 z-40 group flex items-center gap-2 cursor-pointer bc-float"
        >
          <span className="hidden sm:inline-block bg-[#0B2538] text-white text-[11px] font-extrabold px-3 py-1.5 rounded-full shadow-lg border border-sky-400/25">
            ¿Te ayudo? 🦀
          </span>
          <div className="relative w-14 h-14">
            <span className="absolute inset-0 rounded-full bg-[#FF7A52] bc-pulse-ring" />
            <img
              src={MASCOT_IMG}
              alt="Asistente Cangrejito"
              className="relative w-14 h-14 rounded-full object-cover shadow-xl ring-2 ring-[#FF7A52] group-hover:scale-105 transition"
            />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-[8px] font-black text-white">
              ?
            </span>
          </div>
        </button>
      )}

      {/* Interactive Guided FAQ Assistant Chat Drawer */}
      {showChat && (
        <div className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs z-50 flex items-end sm:items-center justify-center sm:p-4">
          <div className={`w-full sm:max-w-md h-[84vh] sm:h-[600px] rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col border bc-slide-up ${cardBg}`}>
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-[#071926] to-[#123D59] text-white px-4 py-3.5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={MASCOT_IMG}
                    alt="Cangrejito"
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-[#FF7A52] shadow-md"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0B2538]" />
                </div>
                <div>
                  <h3 className="font-black text-sm leading-tight">Cangrejito Guía 🦀</h3>
                  <p className="text-[11px] text-emerald-300 font-semibold">En línea • Ayuda paso a paso</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowChat(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Feed */}
            <div className={`flex-1 overflow-y-auto p-3.5 space-y-3 ${dark ? 'bg-[#07141F]' : 'bg-slate-50'}`}>
              {chatMessages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 bc-pop-in ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'bot' && (
                    <img
                      src={MASCOT_IMG}
                      alt="Bot"
                      className="w-7 h-7 rounded-full object-cover shrink-0 ring-1 ring-[#FF7A52]/50"
                    />
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-[#FF7A52] text-white rounded-br-sm font-bold'
                        : dark
                        ? 'bg-[#0E2233] text-slate-100 border border-slate-700/80 rounded-bl-sm'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                    }`}
                  >
                    {renderChatText(msg.text)}
                    {msg.actionLabel && msg.actionType && (
                      <button
                        type="button"
                        onClick={() => handleChatAction(msg.actionType)}
                        className="mt-2.5 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold shadow-xs cursor-pointer"
                      >
                        <span>{msg.actionLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* Animated Typing Indicator */}
              {chatTyping && (
                <div className="flex items-end gap-2 bc-pop-in">
                  <img src={MASCOT_IMG} alt="Bot" className="w-7 h-7 rounded-full object-cover shrink-0" />
                  <div className={`px-4 py-3 rounded-2xl rounded-bl-sm border flex items-center gap-1 ${cardBg}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A52] bc-dot-1" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A52] bc-dot-2" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A52] bc-dot-3" />
                  </div>
                </div>
              )}

              {/* Quick FAQ Interactive Buttons */}
              <div className="pt-2 space-y-1.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wider opacity-60 px-1">
                  Elige una pregunta rápida:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {FAQ_OPTIONS.map(faq => (
                    <button
                      key={faq.id}
                      type="button"
                      onClick={() => handleFaqSelect(faq)}
                      className={`text-left text-[11px] font-bold px-3 py-2 rounded-xl border transition active:scale-95 cursor-pointer ${
                        dark
                          ? 'bg-[#0E2233] border-sky-500/30 text-sky-200 hover:border-[#FF7A52]'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-[#FF7A52] hover:text-[#0B2538] shadow-2xs'
                      }`}
                    >
                      {faq.shortLabel}
                    </button>
                  ))}
                </div>
              </div>
              <div ref={chatEndRef} />
            </div>

            {/* Free Question Input */}
            <form
              onSubmit={handleChatFreeSubmit}
              className={`p-3 border-t flex items-center gap-2 shrink-0 ${
                dark ? 'bg-[#0E2233] border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Escribe tu duda (ej. precios, whatsapp, instalar)..."
                className={`flex-1 px-3 py-2 text-xs border rounded-xl focus:outline-none focus:border-[#FF7A52] ${inputBg}`}
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-[#FF7A52] hover:bg-[#e55a30] text-white shadow-xs cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-xl border border-white/10 whitespace-nowrap">
          {toast}
        </div>
      )}
    </div>
  );
}
