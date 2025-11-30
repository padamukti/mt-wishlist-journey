import React, { useState, useEffect } from 'react';
import { Heart, Link as LinkIcon, Check, Camera, X, CalendarHeart, Sparkles, ExternalLink, Coffee } from 'lucide-react';

// --- DATA AWAL (Initial Data) ---
const initialDateIdeas = [
  { 
    id: 'beach', 
    title: 'Beach Date', 
    description: 'Pasir putih, suara ombak, ubur-ubur dan jejak kaki menapaki pantai.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
  { 
    id: 'sunset', 
    title: 'Sunset Date', 
    description: 'Menyaksikan langit berubah warna menjadi kanvas rindu, asekk.',
    image: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
  { 
    id: 'classroom', 
    title: 'Classroom Date', 
    description: 'Sibuk mengerjakan proposal padahal sambil mau ketemu, hehe.',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=600', 
    isDone: true, 
    link: 'https://drive.google.com/drive/folders/1cg9NmPyuHR2ZaRYdNLyf2kohfpMupAQW?usp=sharing', 
    type: 'standard' 
  },
  { 
    id: 'movie', 
    title: 'Movie Date', 
    description: 'Popcorn, film seru, dan canda tawa yang menyenangkan.',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
  { 
    id: 'painting', 
    title: 'Painting Date', 
    description: 'Melukis warna-warni kekonyolan kita di atas kanvas.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
  { 
    id: 'cake', 
    title: 'Cake Date', 
    description: 'Meskipun nyatanya kamu lebih manis daripada kue nya.',
    image: 'https://images.unsplash.com/photo-1736267095915-0163cd1d13ca?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
  { 
    id: 'nature', 
    title: 'Nature Date', 
    description: 'Nyatanya sejuknya alam gabisa mengalahkan sejuknya tatapanmu.',
    image: 'https://images.unsplash.com/photo-1591217551630-09d8d31a015b?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
  { 
    id: 'museum', 
    title: 'Museum Date', 
    description: 'Mengenang sejarah dan menikmati keindahan seni bersama karya seni Tuhan.',
    image: 'https://plus.unsplash.com/premium_photo-1706287610557-a854b49afc74?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
  { 
    id: 'photobox', 
    title: 'Photo Box Date', 
    description: 'Pose lucu, pose jelek, abadikan semuanya berkali-kali!',
    image: 'https://images.unsplash.com/photo-1578376706507-35e6dd7af19c?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    links: [], 
    type: 'repeatable', 
    count: 0 
  },
  // --- NEW: COFFEE SHOP DATE (Repeatable) ---
  { 
    id: 'coffee', 
    title: 'Coffee Shop Date', 
    description: 'Aroma kopi, obrolan ringan maupun deep talk, asalkan berdua.',
    image: 'https://images.unsplash.com/photo-1542372147193-a7aca54189cd?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    links: [], 
    type: 'repeatable', 
    count: 0 
  },
  { 
    id: 'train', 
    title: 'Train Date', 
    description: 'Duduk berdampingan menikmati pemandangan perjalanan dan kehidupan duniawi.',
    image: 'https://images.unsplash.com/photo-1709102609178-b21b256efa73?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
    { 
    id: 'braga', 
    title: 'Braga Date', 
    description: 'Jalan jalan santai sambil nyari mamang mamang cosplay pocong.',
    image: 'https://images.unsplash.com/photo-1611638281871-1063d3e76e1f?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
  { 
    id: 'library', 
    title: 'Library Date', 
    description: 'Hening berdua, tersesat dalam dunia buku dan teh.',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600', 
    isDone: true, 
    link: 'https://drive.google.com/drive/folders/1LCVjyQ-BfrG9OA0CKjVl4bTmKSW-YYRg?usp=sharing', 
    type: 'standard' 
  },
  { 
    id: 'timezone', 
    title: 'Timezone / Arcade', 
    description: 'Kompetisi seru-seruan memperebutkan boneka! (requst boneka labubu, udah follow)',
    image: 'https://images.unsplash.com/photo-1636070759654-5c93bbca2862?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
  { 
    id: 'playground', 
    title: 'Playground Date', 
    description: 'Kembali menjadi anak kecil yang bebas tertawa lepas.',
    image: 'https://images.unsplash.com/photo-1763306057619-751679b47a55?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
  { 
    id: 'picnic', 
    title: 'Picnic Date', 
    description: 'Gelar tikar, makan snack, dan ngobrol tentang kenapa alien ga menyerang bumi.',
    image: 'https://images.unsplash.com/photo-1596241913242-b20788b3dfeb?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
  { 
    id: 'mountain', 
    title: 'Mountain Date', 
    description: 'Mendaki tinggi untuk melihat dunia bersamamu (bismillah papandayan).',
    image: 'https://images.unsplash.com/photo-1621262037065-a780408d54cb?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
  { 
    id: 'aljabar', 
    title: 'Aljabar Date', 
    description: 'Menyusuri karya keindahan masjid yang menjadi tempat singgah emak emak.',
    image: 'https://images.unsplash.com/photo-1634300361357-4a41334a778d?auto=format&fit=crop&q=80&w=600', 
    isDone: false, 
    link: '', 
    type: 'standard' 
  },
];

// --- COMPONENTS ---

const LinkModal = ({ isOpen, onClose, onSubmit, title, type }) => {
  const [url, setUrl] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-rose-950/20 backdrop-blur-md transition-all">
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-md p-6 border border-white/60 transform scale-100 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-serif text-rose-950">
            {type === 'repeatable' ? 'Add New Collection' : `Memories for ${title}`}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-rose-500">
            <X size={24} />
          </button>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          {type === 'repeatable' 
            ? 'Paste the Google Drive link for this specific session.' 
            : 'Paste the Google Drive link where you stored our photos/videos for this date.'}
        </p>
        <input
          type="text"
          placeholder="https://drive.google.com/..."
          className="w-full p-3 border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white/60 mb-6 text-gray-700 placeholder-rose-300"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 px-4 rounded-xl border border-rose-100 text-gray-600 hover:bg-rose-50 font-medium transition-colors">
            Cancel
          </button>
          <button 
            onClick={() => { onSubmit(url); setUrl(''); }}
            disabled={!url}
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-rose-400 to-rose-600 text-white font-medium hover:shadow-lg hover:shadow-rose-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Save Memory
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [dates, setDates] = useState(() => {
    // Versi local storage diubah ke v5 untuk memuat data baru 'Coffee Shop'
    const saved = localStorage.getItem('miftah-tanzil-journey-v7'); 
    return saved ? JSON.parse(saved) : initialDateIdeas;
  });

  const [activeModal, setActiveModal] = useState(null);
  const [activeModalType, setActiveModalType] = useState('standard'); 
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    localStorage.setItem('miftah-tanzil-journey-v7', JSON.stringify(dates));
    
    const total = dates.length;
    const completed = dates.reduce((acc, curr) => {
        if (curr.type === 'repeatable') return acc + (curr.count > 0 ? 1 : 0);
        return acc + (curr.isDone ? 1 : 0);
    }, 0);
    
    const percentage = Math.round((completed / total) * 100);
    setProgress(percentage);
  }, [dates]);

  const handleCheck = (id, type) => {
    setActiveModal(id);
    setActiveModalType(type);
  };

  const handleSaveLink = (link) => {
    setDates(prev => prev.map(date => {
      if (date.id === activeModal) {
        if (date.type === 'repeatable') {
          return { 
            ...date, 
            count: (date.count || 0) + 1, 
            links: [...(date.links || []), link], 
            isDone: true 
          };
        }
        return { ...date, isDone: true, link: link };
      }
      return date;
    }));
    setActiveModal(null);
  };

  return (
    <div className="min-h-screen bg-rose-50/50 font-sans selection:bg-rose-200 overflow-x-hidden">
      
      {/* --- BACKGROUND ACCENTS --- */}
      <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-rose-200/40 rounded-full blur-[120px]" />
          <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-pink-200/30 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-rose-200/30 rounded-full blur-[120px]" />
      </div>

      {/* --- HERO HEADER --- */}
      <header className="relative pt-16 pb-10 px-6 text-center">
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-md px-5 py-2 rounded-full border border-white/60 shadow-sm mb-6 animate-fade-in">
            <Sparkles size={14} className="text-rose-500" />
            <span className="text-xs font-bold tracking-[0.2em] text-rose-900/70 uppercase">Our Gallery Bucket List</span>
          </div>
          
          {/* JUDUL UTAMA */}
          <h1 className="text-4xl md:text-6xl font-serif text-rose-950 mb-3 tracking-tight drop-shadow-sm">
            Wishlist Checklist
          </h1>
          
          {/* SUB JUDUL */}
          <h2 className="text-xl md:text-2xl font-serif text-rose-700/80 mb-8 font-light tracking-wide">
            Miftah <span className="text-amber-800 font-medium text-3xl align-middle">&</span> Tanzil Journey
          </h2>

          {/* DREAM COME TRUE INDICATOR */}
          <div className="bg-white/40 backdrop-blur-xl p-6 rounded-3xl shadow-xl shadow-rose-200/40 border border-white/60 max-w-sm mx-auto transition-all hover:scale-[1.02] duration-500 group">
             <div className="flex flex-col items-center">
                <span className="text-xs font-bold tracking-[0.2em] text-rose-900 uppercase mb-2">Dream Come True</span>
                
                <span className="text-3xl font-serif text-rose-600 font-bold tracking-tight mb-2">
                    {progress}%
                </span>

                <div className="w-full bg-white/50 rounded-full h-1 mb-3 overflow-hidden">
                    <div 
                        className="bg-gradient-to-r from-rose-300 to-rose-500 h-full rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <div className="flex items-center justify-center gap-1">
                    {[1, 2, 3, 4, 5].map((h) => (
                        <div key={h} className="relative">
                            <Heart 
                                size={15} 
                                className={`transition-all duration-700 ease-out transform ${
                                    progress >= h * 20 
                                    ? 'fill-rose-500 text-rose-500 scale-110 drop-shadow-md' 
                                    : 'text-rose-300/50 scale-100'
                                }`} 
                                strokeWidth={progress >= h * 20 ? 0 : 2}
                            />
                            {progress >= h * 20 && (
                                <Sparkles 
                                    size={8} 
                                    className="absolute -top-1 -right-1 text-yellow-400 animate-pulse" 
                                />
                            )}
                        </div>
                    ))}
                </div>
             </div>
          </div>
        </div>
      </header>

      {/* --- GRID CONTENT --- */}
      <main className="max-w-6xl mx-auto px-4 pb-32">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          
          {dates.map((date) => (
            <div 
              key={date.id} 
              className={`group relative bg-white/40 backdrop-blur-lg rounded-3xl p-3 shadow-lg hover:shadow-2xl hover:shadow-rose-200/40 transition-all duration-500 border border-white/50 flex flex-col h-full hover:-translate-y-1`}
            >
              {/* Image Area */}
              <div className="relative aspect-square overflow-hidden rounded-2xl mb-3 bg-gray-100 shadow-inner">
                <img 
                  src={date.image} 
                  alt={date.title} 
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${date.isDone ? 'filter grayscale-[20%]' : ''}`}
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-rose-900/40 via-transparent to-transparent opacity-60" />

                {/* Status Badge */}
                <div className="absolute top-2 right-2">
                  {date.isDone ? (
                    <div className="bg-white/90 backdrop-blur text-rose-500 p-1.5 rounded-full shadow-sm animate-in zoom-in">
                        <Check size={14} strokeWidth={3} />
                    </div>
                  ) : null}
                </div>

                {/* Counter for Repeatable */}
                {date.type === 'repeatable' && date.count > 0 && (
                    <div className="absolute bottom-2 left-2 bg-rose-500/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm">
                        {date.count} Memories
                    </div>
                )}

                {/* Stempel COMPLETED */}
                {date.isDone && date.type !== 'repeatable' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                        <div className="border-[3px] border-white/80 text-white/95 rounded-lg px-2 py-1 text-sm md:text-lg font-black uppercase tracking-widest transform -rotate-12 opacity-90 shadow-sm mix-blend-overlay">
                            DONE
                        </div>
                    </div>
                )}
              </div>

              {/* Title Area */}
              <h3 className="text-sm md:text-base font-serif text-gray-800 mb-1 leading-tight text-center group-hover:text-rose-600 transition-colors px-1">
                  {date.title}
              </h3>

              {/* Deskripsi Kecil */}
              <p className="text-[10px] text-gray-500 text-center px-2 mb-3 leading-relaxed font-light italic opacity-80 line-clamp-2">
                 {date.description}
              </p>

              {/* Action Area */}
              <div className="mt-auto space-y-2">
                
                {/* 1. Main Action Button */}
                <button
                    onClick={() => handleCheck(date.id, date.type)}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-xs tracking-wide transition-all duration-300 shadow-sm ${
                        date.isDone 
                        ? 'bg-white/60 text-rose-600 border border-rose-100 hover:bg-rose-100' 
                        : 'bg-gradient-to-r from-gray-800 to-gray-900 text-white hover:from-rose-400 hover:to-rose-500 hover:shadow-rose-200'
                    }`}
                >
                    {date.type === 'repeatable' ? (
                        <>
                            {date.id === 'coffee' ? <Coffee size={14} /> : <Camera size={14} />}
                            <span>Add Memory</span>
                        </>
                    ) : (
                        <>
                            {date.isDone ? <Check size={14} /> : <div className="w-3.5 h-3.5 border-2 border-white/30 rounded-full" />}
                            <span>{date.isDone ? 'Completed' : 'Mark Done'}</span>
                        </>
                    )}
                </button>

                {/* 2. Link List Area */}
                
                {/* A. Standard Link Display */}
                {date.type === 'standard' && date.link && (
                    <a 
                        href={date.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1 w-full py-1.5 text-[10px] text-rose-500 bg-rose-50/40 rounded-lg border border-rose-100 hover:bg-white hover:shadow-sm transition-all"
                    >
                        <ExternalLink size={10} />
                        <span>View Drive</span>
                    </a>
                )}

                {/* B. Repeatable Link Display (Iterated List) */}
                {date.type === 'repeatable' && date.links && date.links.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 justify-center max-h-16 overflow-y-auto custom-scrollbar">
                        {date.links.map((link, index) => (
                            <a 
                                key={index}
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 px-2 py-1 text-[10px] bg-white/70 border border-rose-100 text-gray-500 rounded-md hover:text-rose-500 hover:border-rose-300 transition-colors"
                            >
                                <span>#{index + 1}</span>
                                <ExternalLink size={8} />
                            </a>
                        ))}
                    </div>
                )}
              </div>
            </div>
          ))}

        </div>
      </main>

      {/* --- FOOTER --- */}
      <footer className="text-center py-8 text-rose-900/30 text-xs font-medium tracking-widest uppercase">
        <p>Miftah & Tanzil Journey</p>
      </footer>

      {/* --- MODAL INSTANCE --- */}
      <LinkModal 
        isOpen={!!activeModal} 
        onClose={() => setActiveModal(null)} 
        onSubmit={handleSaveLink}
        title={activeModal ? dates.find(d => d.id === activeModal)?.title : ''}
        type={activeModalType}
      />
      
    </div>
  );
}