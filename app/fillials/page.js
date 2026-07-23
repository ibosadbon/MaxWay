'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin } from 'lucide-react';


const BRANCHES = [
  { id: 1, name: 'MW01 - MINOR', address: 'Ул. Осиё, 84А (ориентир: м-в Минор, напротив ЖК Minor)', hours: '09:00 - 03:00', phone: '+998 71 200 54 00', lat: 41.3323, lng: 69.2841 },
  { id: 2, name: 'MW02 - YUNUSABAD', address: 'Ул. Юнус-Ота, 19-й квартал', hours: '09:00 - 03:00', phone: '+998 71 200 54 00', lat: 41.3688, lng: 69.2905 },
  { id: 3, name: 'MW03 - AMIR TEMUR', address: 'Пр-т Амира Темура, 25', hours: '09:00 - 03:00', phone: '+998 71 200 54 00', lat: 41.3111, lng: 69.2797 },
  { id: 4, name: 'MW04 - BABUR', address: 'Ул. Бабура, 6', hours: '09:00 - 03:00', phone: '+998 71 200 54 00', lat: 41.2982, lng: 69.2562 },
  { id: 5, name: 'MW05 - PARKENT', address: 'М-в Мавлоно Риёзи, 30В (ул. Паркентская)', hours: '09:00 - 03:00', phone: '+998 71 200 54 00', lat: 41.3184, lng: 69.3245 },
  { id: 6, name: 'MW06 - ALMAZAR', address: 'М-в Алмазар, 8/21-й квартал, 2Б/1', hours: '09:00 - 03:00', phone: '+998 71 200 54 00', lat: 41.3025, lng: 69.2089 },
  { id: 7, name: 'MW07 - SHOTA RUSTAVELI', address: 'Ул. Шота Руставели, 9Б', hours: '09:00 - 03:00', phone: '+998 71 200 54 00', lat: 41.2915, lng: 69.2520 },
  { id: 8, name: 'MW08 - FARHAD', address: 'Ул. Фархадская', hours: '09:00 - 03:00', phone: '+998 71 200 54 00', lat: 41.2758, lng: 69.1852 },
  { id: 9, name: 'MW09 - BUYUK IPAK YULI', address: 'Ул. Буюк Ипак Йули', hours: '09:00 - 03:00', phone: '+998 71 200 54 00', lat: 41.3268, lng: 69.3292 },
  { id: 10, name: 'MW10 - FERUZA', address: 'Массив Феруза-1', hours: '08:00 - 03:00', phone: '+998 71 200 54 00', lat: 41.3541, lng: 69.3512 },
  { id: 11, name: 'MW11 - SERGELI', address: 'Массив Сергели-8', hours: '09:00 - 03:00', phone: '+998 71 200 54 00', lat: 41.2215, lng: 69.2201 },
];

export default function FilialsPage() {
  const [search, setSearch] = useState('');
  const [selectedBranch, setSelectedBranch] = useState(BRANCHES[0]);
  const mapRef = useRef(null);
  const leafletMap = useRef(null);
  const markersRef = useRef({});

  
  const filteredBranches = BRANCHES.filter(
    (b) =>
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.address.toLowerCase().includes(search.toLowerCase())
  );

  
  useEffect(() => {
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    
    import('leaflet').then((L) => {
      if (!mapRef.current) return;

      
      if (leafletMap.current) {
        leafletMap.current.remove();
      }

    
      const customIcon = L.divIcon({
        className: 'custom-leaflet-marker',
        html: `
          <div style="
            background: #8064f4;
            color: white;
            border-radius: 50%;
            width: 38px;
            height: 38px;
            display: flex;
            align-[#8064f4];
            align-items: center;
            justify-content: center;
            font-weight: 900;
            font-size: 10px;
            border: 3px solid white;
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            text-align: center;
            line-height: 1;
          ">
            MAX<br/>WAY
          </div>
        `,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
      });

      
      const map = L.map(mapRef.current).setView(
        [selectedBranch.lat, selectedBranch.lng],
        13
      );
      leafletMap.current = map;

      
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      
      BRANCHES.forEach((branch) => {
        const marker = L.marker([branch.lat, branch.lng], { icon: customIcon })
          .addTo(map)
          .bindPopup(`<b>${branch.name}</b><br/>${branch.address}`);

        marker.on('click', () => {
          setSelectedBranch(branch);
        });

        markersRef.current[branch.id] = marker;
      });
    });

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);

  
  const handleSelectBranch = (branch) => {
    setSelectedBranch(branch);
    if (leafletMap.current) {
      leafletMap.current.flyTo([branch.lat, branch.lng], 15, { duration: 1.2 });
      if (markersRef.current[branch.id]) {
        markersRef.current[branch.id].openPopup();
      }
    }
  };

  
  const openNavigation = (lat, lng) => {
    window.open(
      `https://yandex.com/maps/?rtext=~${lat},${lng}&rtt=auto`,
      '_blank'
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-8 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-black text-gray-900 mb-6">Филиалы</h1>

        
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col lg:flex-row h-[750px]">
          
          
          <div className="w-full lg:w-[480px] p-6 flex flex-col h-full border-r border-gray-100 shrink-0">
            
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Поиск по адресу или организации"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#f2f2f3] pl-11 pr-4 py-3.5 rounded-2xl text-sm outline-none text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#8064f4]/20 transition"
              />
            </div>

            
            <div className="flex-1 overflow-y-auto pr-1 space-y-4 scrollbar-thin">
              {filteredBranches.map((branch) => {
                const isSelected = selectedBranch.id === branch.id;
                return (
                  <div
                    key={branch.id}
                    onClick={() => handleSelectBranch(branch)}
                    className={`p-5 rounded-2xl border transition duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[#8064f4] bg-white shadow-md'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                  
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin size={20} className="text-gray-900 shrink-0" />
                      <h3 className="font-extrabold text-gray-900 text-base tracking-tight">
                        {branch.name}
                      </h3>
                    </div>

                    
                    <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                      {branch.address}
                    </p>

                    
                    <div className="flex flex-wrap items-center justify-between text-xs text-gray-800 font-medium mb-4 gap-y-1">
                      <div>
                        <span className="text-gray-400">График работы: </span>
                        <span>{branch.hours}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Телефон: </span>
                        <span>{branch.phone}</span>
                      </div>
                    </div>

                    
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openNavigation(branch.lat, branch.lng);
                        }}
                        className="bg-[#8064f4] hover:bg-[#6e52e0] text-white text-sm font-bold py-3 px-4 rounded-2xl transition cursor-pointer"
                      >
                        Построить маршрут
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectBranch(branch);
                        }}
                        className="bg-[#f2f2f3] hover:bg-gray-200 text-gray-900 text-sm font-bold py-3 px-4 rounded-2xl transition cursor-pointer"
                      >
                        Подробнее
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredBranches.length === 0 && (
                <div className="text-center text-gray-400 py-12">
                  Филиалы не найдены
                </div>
              )}
            </div>
          </div>

        
          <div className="flex-1 h-full min-h-[350px] relative bg-gray-100">
            <div ref={mapRef} className="w-full h-full z-0" />
          </div>

        </div>
      </div>
    </div>
  );
}