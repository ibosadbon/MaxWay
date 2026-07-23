'use client';

import React, { useState, useEffect, createContext, useContext } from 'react';
import Image from 'next/image';
import Link from 'next/link'; 
import { Menu, MapPin, ChevronDown, Search, ShoppingCart, X, Trash2, ChevronUp, Store, Info, PhoneCall } from 'lucide-react';
import './globals.css';

const SearchContext = createContext({ searchQuery: '' });
export const useSearch = () => useContext(SearchContext);

const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};


function Header({ 
  deliveryType, setDeliveryType, cartItems, onOpenCart, onOpenAuth, onLogout,
  isLoggedIn, onOpenAddress, selectedAddress, searchQuery, setSearchQuery, 
  isSearchOpen, setIsSearchOpen, onOpenMenu
}) {
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalSum = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <header className="w-full bg-white border-b border-gray-100 py-3 px-4 md:px-8 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-6">
        <button 
          onClick={onOpenMenu}
          className="text-gray-800 hover:text-[#8064f4] transition cursor-pointer p-1 rounded-xl hover:bg-gray-100"
        >
          <Menu size={24} />
        </button>

        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 rounded-xl relative overflow-hidden">
            <Image src="/logo.png" alt="Logo" fill className="object-cover" priority />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-gray-900">Maxway</span>
        </Link>

        <div className="hidden md:flex bg-[#f2f2f3] p-1 rounded-full items-center">
          <button onClick={() => setDeliveryType('delivery')} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${deliveryType === 'delivery' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>
            Доставка
          </button>
          <button onClick={() => setDeliveryType('pickup')} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${deliveryType === 'pickup' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>
            Самовывоз
          </button>
        </div>

        <button onClick={onOpenAddress} className="hidden md:flex items-center gap-2 bg-[#f2f2f3] hover:bg-gray-200 transition px-4 py-3 rounded-2xl text-gray-900 text-sm font-semibold cursor-pointer max-w-[200px]">
          <MapPin size={18} className="text-gray-900 shrink-0" />
          <span className="truncate">{selectedAddress}</span>
          <ChevronDown size={16} className="text-gray-500 ml-1 shrink-0" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        {isSearchOpen ? (
          <div className="relative flex items-center">
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Поиск..." autoFocus className="bg-gray-100 px-4 py-2 pr-8 rounded-2xl outline-none text-sm w-40 md:w-60" />
            <button onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }} className="absolute right-2 text-gray-400 hover:text-gray-600 cursor-pointer">
              <X size={16} />
            </button>
          </div>
        ) : (
          <button onClick={() => setIsSearchOpen(true)} className="w-12 h-12 bg-[#f2f2f3] hover:bg-gray-200 rounded-2xl flex items-center justify-center text-gray-900 transition cursor-pointer">
            <Search size={20} />
          </button>
        )}
        <button onClick={onOpenCart} className="flex items-center gap-2 bg-[#8064f4] hover:bg-[#6e52e0] transition px-5 h-12 rounded-2xl text-white font-semibold shadow-sm cursor-pointer relative">
          <ShoppingCart size={18} />
          <span>{formatPrice(totalSum)} UZS</span>
          {totalItems > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">{totalItems}</span>}
        </button>
        {isLoggedIn ? (
          <button onClick={onLogout} className="bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 transition px-6 h-12 rounded-2xl text-sm font-semibold cursor-pointer">Выйти</button>
        ) : (
          <button onClick={onOpenAuth} className="bg-[#f2f2f3] hover:bg-gray-200 transition px-6 h-12 rounded-2xl text-gray-900 text-sm font-semibold cursor-pointer">Войти</button>
        )}
      </div>
    </header>
  );
}


function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="w-full bg-white border-t border-gray-100 pt-12 pb-6 px-4 md:px-12 mt-auto relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-gray-100">
        <div className="flex flex-col gap-5">
          <Link href="/" className="text-[#8064f4] font-black text-3xl tracking-tight">maxway</Link>
          <div className="flex flex-col gap-2.5 max-w-[150px]">
            <a href="#" className="hover:opacity-80 transition">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="w-full" />
            </a>
            <a href="#" className="hover:opacity-80 transition">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="w-full" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3.5 text-gray-600 text-sm font-medium">
          <Link href="/" className="hover:text-gray-900 transition">Меню</Link>
          <Link href="/about" className="hover:text-gray-900 transition">О нас</Link>
          <a href="#" className="hover:text-gray-900 transition">Акции</a>
          <a href="#" className="hover:text-gray-900 transition">Ресторан</a>
          <a href="#" className="hover:text-gray-900 transition">Новости</a>
        </div>

        <div className="flex flex-col gap-3.5 text-gray-600 text-sm font-medium">
          <a href="#" className="hover:text-gray-900 transition">Вакансии</a>
          <Link href="/filials" className="hover:text-gray-900 transition">Адреса и зоны доставки</Link>
          <Link href="/contacts" className="hover:text-gray-900 transition">Контакты</Link>
          <a href="#" className="hover:text-gray-900 transition">Галерея</a>
          <a href="#" className="hover:text-gray-900 transition">Публичная оферта</a>
        </div>

        <div className="flex flex-col items-start md:items-end gap-3">
          <a href="tel:+998712005400" className="text-gray-900 font-extrabold text-xl md:text-2xl hover:underline underline-offset-4">
            +998712005400
          </a>
          <span className="text-gray-400 text-xs font-medium">от 09:00 до 03:00</span>
          <div className="flex items-center gap-3 mt-2">
            <a href="#" className="hover:opacity-80 transition"><img src="https://cdn-icons-png.flaticon.com/512/174/174855.png" alt="Instagram" className="w-6 h-6 object-contain" /></a>
            <a href="#" className="hover:opacity-80 transition"><img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" alt="YouTube" className="w-6 h-6 object-contain" /></a>
            <a href="#" className="hover:opacity-80 transition"><img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" className="w-6 h-6 object-contain" /></a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500 text-sm font-medium">
        <div>© 2026 Maxway. Все права защищены.</div>
        <div className="flex items-center gap-1.5 text-gray-400"><span className="text-green-500">💚</span> from Delever</div>
      </div>

      <button onClick={scrollToTop} className="absolute -top-6 right-4 md:right-12 w-12 h-12 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center text-gray-500 hover:text-gray-900 transition cursor-pointer z-10">
        <ChevronUp size={20} />
      </button>
    </footer>
  );
}

export default function RootLayout({ children }) {
  const [deliveryType, setDeliveryType] = useState('delivery');
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAddressOpen, setIsAddressOpen] = useState(false);
  const [addressInput, setAddressInput] = useState('');
  const [selectedAddress, setSelectedAddress] = useState('Укажите адрес');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleAddToCartEvent = (e) => {
      const product = e.detail;
      setCartItems(prev => {
        const existing = prev.find(item => item.id === product.id);
        if (existing) return prev.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item);
        return [...prev, {...product, quantity: 1}];
      });
    };

    window.addEventListener('add-to-cart', handleAddToCartEvent);
    return () => window.removeEventListener('add-to-cart', handleAddToCartEvent);
  }, []);

  const removeFromCart = (id) => setCartItems(prev => prev.filter(item => item.id !== id));

  const handleCheckout = () => {
    if (cartItems.length === 0) return alert('Ваша корзина пуста!');
    const totalSum = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    alert(`Заказ успешно оформлен!\nСумма к оплате: ${formatPrice(totalSum)} UZS`);
    setCartItems([]);
    setIsCartOpen(false);
  };

  return (
    <html lang="ru">
      <body className="min-h-screen flex flex-col bg-gray-50 antialiased">
        <Header 
          deliveryType={deliveryType} setDeliveryType={setDeliveryType} cartItems={cartItems} 
          onOpenCart={() => setIsCartOpen(true)} onOpenAuth={() => setIsAuthOpen(true)} 
          onLogout={() => { setIsLoggedIn(false); alert('Вы вышли из профиля.'); }} isLoggedIn={isLoggedIn} 
          onOpenAddress={() => setIsAddressOpen(true)} selectedAddress={selectedAddress} 
          searchQuery={searchQuery} setSearchQuery={setSearchQuery} isSearchOpen={isSearchOpen} setIsSearchOpen={setIsSearchOpen}
          onOpenMenu={() => setIsMenuOpen(true)}
        />

        <SearchContext.Provider value={{ searchQuery }}>
          <main className="flex-1">
            {children}
          </main>
        </SearchContext.Provider>

        <Footer />

        
        {isMenuOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex justify-start transition-opacity">
            <div className="bg-white w-full max-w-xs h-full p-6 shadow-2xl flex flex-col justify-between relative">
              <div>
                <div className="flex justify-between items-center pb-6 border-b border-gray-100">
                  <div className="font-extrabold text-2xl text-gray-900 tracking-tight">Maxway</div>
                  <button onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer">
                    <X size={24} />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-2">
                
                  <Link 
                    href="/fillials" 
                    onClick={() => setIsMenuOpen(false)} 
                    className="flex items-center gap-3 px-4 py-3.5 text-gray-800 font-semibold rounded-2xl hover:bg-gray-50 hover:text-[#8064f4] transition"
                  >
                    <Store size={20} className="text-[#8064f4]" />
                    <span>Филиалы</span>
                  </Link>

                  
                  <Link 
                    href="/about" 
                    onClick={() => setIsMenuOpen(false)} 
                    className="flex items-center gap-3 px-4 py-3.5 text-gray-800 font-semibold rounded-2xl hover:bg-gray-50 hover:text-[#8064f4] transition"
                  >
                    <Info size={20} className="text-[#8064f4]" />
                    <span>О нас</span>
                  </Link>

                  
                  <Link 
                    href="/contacts" 
                    onClick={() => setIsMenuOpen(false)} 
                    className="flex items-center gap-3 px-4 py-3.5 text-gray-800 font-semibold rounded-2xl hover:bg-gray-50 hover:text-[#8064f4] transition"
                  >
                    <PhoneCall size={20} className="text-[#8064f4]" />
                    <span>Контакты</span>
                  </Link>
                </nav>
              </div>

             
            </div>
            
            <div className="flex-1" onClick={() => setIsMenuOpen(false)}></div>
          </div>
        )}

        
        {isAuthOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-6 relative">
              <button onClick={() => setIsAuthOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"><X size={20} /></button>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Вход на сайт</h2>
              <form onSubmit={(e) => { e.preventDefault(); setIsAuthOpen(false); setIsLoggedIn(true); }} className="flex flex-col gap-4">
                <input type="tel" placeholder="+998 (__) ___-__-__" required className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-gray-900 focus:outline-none focus:border-[#8064f4]" />
                <button type="submit" className="w-full bg-[#8064f4] text-white font-bold py-3.5 rounded-2xl">Войти</button>
              </form>
            </div>
          </div>
        )}

        {isAddressOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-6 relative">
              <button onClick={() => setIsAddressOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"><X size={20} /></button>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Укажите адрес доставки</h2>
              <form onSubmit={(e) => { e.preventDefault(); if(addressInput.trim()){ setSelectedAddress(addressInput); setIsAddressOpen(false); } }} className="flex flex-col gap-4">
                <input type="text" value={addressInput} onChange={(e) => setAddressInput(e.target.value)} placeholder="Город, улица, дом" required className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-gray-900 focus:outline-none focus:border-[#8064f4]" />
                <button type="submit" className="w-full bg-[#8064f4] text-white font-bold py-3.5 rounded-2xl">Сохранить</button>
              </form>
            </div>
          </div>
        )}

        {isCartOpen && (
          <div className="fixed inset-0 bg-black/50 flex justify-end z-50">
            <div className="bg-white w-full max-w-sm h-full p-6 shadow-xl flex flex-col">
              <div className="flex justify-between items-center mb-6"><h2 className="text-xl font-bold text-gray-900">Корзина</h2><button className="cursor-pointer text-gray-500" onClick={() => setIsCartOpen(false)}><X /></button></div>
              <div className="flex-1 overflow-y-auto">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
                    <div><p className="font-semibold text-gray-900">{item.name}</p><p className="text-sm text-gray-500">{formatPrice(item.price)} UZS x {item.quantity}</p></div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 cursor-pointer"><Trash2 size={18}/></button>
                  </div>
                ))}
              </div>
              <button onClick={handleCheckout} className="w-full bg-[#8064f4] text-white py-4 rounded-2xl font-bold mt-4">Оформить заказ</button>
            </div>
          </div>
        )}
      </body>
    </html>
  );
}