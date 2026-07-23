'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { useSearch } from './layout';


const PRODUCTS = [
  { id: 1, name: 'Клаб Сэндвич Классический', price: 28000, category: 'sandwiches', tags: [], src: '/image copy 2.png', description: 'Сытный и сочный клаб-сэндвич.', ingredients: 'Тостовый хлеб, куриное филе, ветчина, сыр, овощи, соус.', weight: '220 г', calories: '410 ккал' },
  { id: 6, name: 'Бургер Шеф-Макс', price: 38000, category: 'burgers', tags: ['new'], src: '/image copy 3.png', description: 'Премиальный бургер от шефа.', ingredients: 'Бриошь, котлета ангус, чеддер, карамельный лук, BBQ.', weight: '280 г', calories: '590 ккал' },
  { id: 2, name: 'Сэндвич с Курицей', price: 26000, category: 'sandwiches', tags: [], src: '/image copy 4.png', description: 'Классический закрытый сэндвич.', ingredients: 'Багет, куриное филе, огурец, томаты, белый соус.', weight: '190 г', calories: '350 ккал' },
  { id: 3, name: 'Дабл Бургер Maxway', price: 35000, category: 'burgers', tags: [], src: '/image copy 5.png', description: 'Двойная порция сочного мяса.', ingredients: 'Булочка, 2 котлеты, двойной чеддер, соленые огурцы.', weight: '310 г', calories: '680 ккал' },
  { id: 4, name: 'Картошка Фри', price: 14000, category: 'snacks', tags: [], src: '/image copy 6.png', description: 'Золотистый хрустящий картофель фри.', ingredients: 'Картофель, соль, растительное масло.', weight: '110 г', calories: '290 ккал' },
  { id: 5, name: 'Coca-Cola 0.5L', price: 9000, category: 'drinks', tags: [], src: '/image copy 7.png', description: 'Освежающий напиток.', ingredients: 'Вода, сахар, карамельный краситель, кофеин.', weight: '500 мл', calories: '210 ккал' },
  { id: 7, name: 'Мороженое Ванильное рожок', price: 8000, category: 'icecream', tags: ['new'], src: '/image copy 8.png', description: 'Нежное сливочное мороженое в рожке.', ingredients: 'Сливки, молоко, сахар, ваниль, вафельный рожок.', weight: '90 г', calories: '180 ккал' },
  { id: 8, name: 'Мороженое Шоколадный', price: 12000, category: 'icecream', tags: ['new'], src: '/image copy 9.png', description: 'Шоколадный пломбир в глазури.', ingredients: 'Сливки, молоко, какао, бельгийский шоколад.', weight: '100 г', calories: '260 ккал' }
];

const formatPrice = (price) => price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

function HomeSlider() {
  const slides = [
    { id: 1, src: '/image.png', alt: 'Акция 1' },
    { id: 2, src: '/image copy.png', alt: 'Акция 2' },
  ];
  const [currentSlide, setCurrentSlide] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setCurrentSlide(p => p === slides.length - 1 ? 0 : p + 1), 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="w-full flex flex-col items-center gap-4 p-4 md:p-8">
      <div className="relative w-full max-w-7xl aspect-[31/10] overflow-hidden rounded-3xl shadow-md">
        {slides.map((slide, idx) => (
          <div key={slide.id} className={`absolute inset-0 transition-opacity duration-1000 ${idx === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
            <Image src={slide.src} alt={slide.alt} fill className="object-cover" priority={idx === 0} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  const { searchQuery } = useSearch(); // Получаем значение поиска из глобального контекста
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const triggerAddToCart = (product) => {
    window.dispatchEvent(new CustomEvent('add-to-cart', { detail: product }));
  };

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes((searchQuery || '').toLowerCase());
    if (activeCategory === 'new') return p.tags.includes('new') && matchesSearch;
    return (activeCategory === 'all' || p.category === activeCategory) && matchesSearch;
  });

  return (
    <div className="pb-20">
      <HomeSlider />

      <section className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-none">
          {[
            { id: 'all', label: 'Все' },
            { id: 'new', label: '🔥 Новинки' },
            { id: 'sandwiches', label: 'Сэндвичи' },
            { id: 'burgers', label: 'Бургеры' },
            { id: 'snacks', label: 'Закуски' },
            { id: 'drinks', label: 'Напитки' },
            { id: 'icecream', label: 'Мороженое' },
          ].map(cat => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`px-6 py-2.5 rounded-2xl font-semibold text-sm transition cursor-pointer whitespace-nowrap ${activeCategory === cat.id ? 'bg-[#8064f4] text-white' : 'bg-white text-gray-900 border border-gray-100 hover:bg-gray-100'}`}>
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex flex-col justify-between h-[380px] relative">
              {product.tags.includes('new') && <span className="absolute top-6 left-6 bg-red-500 text-white font-bold text-xs px-2.5 py-1 rounded-xl z-10">NEW</span>}
              <div className="cursor-pointer group flex-1 flex flex-col" onClick={() => setSelectedProduct(product)}>
                <div className="relative w-full h-[180px] rounded-2xl overflow-hidden bg-gray-50 mb-4 shrink-0">
                  <Image src={product.src} alt={product.name} fill className="object-cover group-hover:scale-105 transition duration-300" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg leading-tight mb-2 line-clamp-2 group-hover:text-[#8064f4] transition">{product.name}</h3>
                  <p className="text-gray-400 text-xs line-clamp-2">{product.description}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="font-extrabold text-gray-900">{formatPrice(product.price)} UZS</span>
                <button onClick={() => triggerAddToCart(product)} className="bg-[#8064f4] text-white font-bold px-5 py-2.5 rounded-2xl text-sm">Добавить</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedProduct(null)}>
          <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden relative shadow-2xl flex flex-col md:flex-row" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 bg-white/80 p-2 rounded-full text-gray-500 hover:text-gray-800 z-10"><X size={20} /></button>
            <div className="relative w-full md:w-1/2 aspect-square min-h-[250px]"><Image src={selectedProduct.src} alt={selectedProduct.name} fill className="object-cover" /></div>
            <div className="w-full md:w-1/2 p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-2">{selectedProduct.name}</h2>
                <p className="text-gray-600 text-sm mb-4">{selectedProduct.description}</p>
                <div className="bg-gray-50 rounded-2xl p-4 mb-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase mb-1">Состав:</h4>
                  <p className="text-gray-700 text-xs">{selectedProduct.ingredients}</p>
                </div>
                <div className="flex gap-4 text-xs text-gray-400">
                  <div>Вес: <span className="text-gray-700 font-bold">{selectedProduct.weight}</span></div>
                  <div>Ккал: <span className="text-gray-700 font-bold">{selectedProduct.calories}</span></div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-4">
                <span className="text-2xl font-black text-gray-900">{formatPrice(selectedProduct.price)} UZS</span>
                <button onClick={() => { triggerAddToCart(selectedProduct); setSelectedProduct(null); }} className="bg-[#8064f4] text-white font-bold px-6 py-3 rounded-2xl">В корзину</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}