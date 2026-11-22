// ===== XIZMATLAR MUTAXASSISLARI =====
const AVATARS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
  'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80'
];
const COVERS = [
  'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80',
  'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=400&q=80',
  'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80',
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&q=80',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80'
];
const BADGES_T = ['top', 'new', 'pro', '', '', ''];

const SERVICE_ICON_SVGS = {
  santexnik: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M18 18l8 8-5 5-8-8a8 8 0 1 1 11-11l8 8-5 5-8-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 20l16 16-8 8-16-16 8-8zm-5 18l9 9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 46l4 4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
  elektrik: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M35 6L17 34h12l-3 24 20-30H39l4-22zm-8 12l10-16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  tozalovchi: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M20 18l6-8h12l6 8v6c0 10-4 18-12 24-8-6-12-14-12-24v-6zm12 18v-18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 42c5 2 10 3 14 3s9-1 14-3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
  it: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect x="12" y="14" width="40" height="28" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M22 50h20M28 42v8m8-8v8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="28" r="6" fill="none" stroke="currentColor" stroke-width="3"/></svg>`,
  tamirchi: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M18 22l8-8 18 18-8 8M16 46l-6 6m22-6l18 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 38l8 8 10-10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  oqituvchi: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M14 24l18-10 18 10-18 10-18-10zm0 8l18 10 18-10M14 24v16l18 10 18-10V24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  default: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="32" cy="32" r="6" fill="none" stroke="currentColor" stroke-width="3"/></svg>`
};

const STAT_ICON_SVGS = {
  rating: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M32 8l7.6 16.2 17.4 2.5-12.7 12.1 3.1 17.2L32 0.8 16.6 56l3.1-17.2L6.9 26.7l17.4-2.5L32 8z" fill="currentColor" opacity="0.85"/></svg>`,
  experience: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M32 10l-18 8v12c0 9 6 17 18 24 12-7 18-15 18-24V18l-18-8zm0 12l8 4v8c0 7-4 12-8 15-4-3-8-8-8-15v-8l8-4z" fill="currentColor" opacity="0.85"/></svg>`,
  jobs: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M18 24h28v26H18z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 24V18a8 8 0 0 1 16 0v6" fill="none" stroke="currentColor" stroke-width="3"/><path d="M27 36l5 5 10-12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};

function getServiceIcon(type, size = 26) {
  const svg = SERVICE_ICON_SVGS[type] || SERVICE_ICON_SVGS.default;
  return `<span class="svc-icon-shell" style="display:inline-flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;color:var(--accent);">
    <svg width="100%" height="100%" viewBox="0 0 64 64" aria-hidden="true" focusable="false" style="display:block;">${svg.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>
  </span>`;
}

function getStatIcon(type, size = 22) {
  const svg = STAT_ICON_SVGS[type] || STAT_ICON_SVGS.rating;
  return `<span class="svc-stat-shell" style="display:inline-flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;">
    <svg width="100%" height="100%" viewBox="0 0 64 64" aria-hidden="true" focusable="false" style="display:block;">${svg.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>
  </span>`;
}

const SVC_DATA = {
  santexnik: {
    icon: 'santexnik', title: 'Santexniklar',
    specs: ["Quvurchi", "Suv ta'mirchi","Kanalizatsiya ustasi","Isitish tizimi mutaxassisi","Vanna montajchisi","Filtrlar ustasi"],
    names: ['Akbar Karimov', 'Jasur Raximov', 'Bobur Toshmatov', 'Sardor Umarov', 'Firdavs Xolmatov', 'Nodir Ergashev', 'Otabek Mirzayev', 'Sherzod Qodirov', 'Anvar Salimov', 'Dilshod Nazarov', 'Baxtiyor Yuldashev', 'Kamol Abdullayev']
  },
  elektrik: {
    icon: 'elektrik', title: 'Elektriklar',
    specs: ["Elektr montajchi", "Kabel ustasi", "Elektr ta'mirchi","Rozetka / Viklyuchatel ustasi","LED yoritish mutaxassisi","Elektr xavfsizlik tekshiruvi"],
    names: ['Temur Aliyev', 'Rustam Botirov', 'Javlon Xasanov', 'Ulugbek Tursunov', 'Mansur Qobilov', 'Aziz Raxmatullayev', 'Eldor Sobirov', 'Sanjar Ismoilov', 'Zafar Xudoyberdiyev', 'Ibrohim Normatov', 'Murod Haydarov', 'Lochin Bekmurodov']
  },
  tozalovchi: {
    icon: 'tozalovchi', title: 'Tozalovchilar',
    specs: ['Uy tozalash', 'Ofis tozalash', 'Deraza yuvish', 'Gilam tozalash', 'Chuqur tozalash', 'Dezinfeksiya xizmati'],
    names: ['Gulnora Karimova', 'Malika Rahimova', 'Shoira Toshmatova', 'Dildora Umarova', 'Nilufar Xolmatova', 'Zulfiya Ergasheva', 'Feruza Mirzayeva', 'Madina Qodirova', 'Nargiza Salimova', 'Kamola Nazarova', 'Barno Yuldasheva', 'Mohira Abdullayeva']
  },
  it: {
    icon: 'it', title: 'IT Xizmatchilar',
    specs: ["Kompyuter ta'mirchi","Tarmoq sozlovchi","Dasturchi","Veb - sayt yaratuvchi","Xavfsizlik mutaxassisi","Ma'lumotlar tiklash"],
    names: ['Azizbek Jurayev', 'Doniyor Mamatov', 'Farrux Sharipov', 'Humoyun Tojiboyev', 'Islom Baxtiyorov', 'Jaloliddin Kamolov', 'Komil Rahmonov', 'Laziz Sotvoldiyev', 'Mirzo Usmonov', 'Nozim Valiyev', 'Oybek Zakirov', 'Parviz Ahmedov']
  },
  tamirchi: {
    icon: 'tamirchi', title: 'Tamirchilar',
    specs: ["Mebel ta'mirchi","Eshik - deraza ustasi","Bo'yoqchi", "Gips-karton ustasi", "Plitka ustasi", "Umumiy ta'mir"],
    names: ['Ravshan Saidov', 'Suxrob Turayev', 'Tohir Usarov', 'Vohid Xamrayev', 'Yorqin Zokirov', 'Abror Berdiyev', 'Bahodir Choriyev', 'Dostonbek Eshmatov', 'Erkin Fayzullayev', 'Gafur Hamidov', 'Hayot Ibragimov', 'Ilhom Jumaniyozov']
  },
  oqituvchi: {
    icon: 'oqituvchi', title: "O'qituvchilar",
    specs: ['Matematika', 'Ingliz tili', 'Fizika', 'Kimyo', 'Biologiya', 'Tarix'],
    names: ['Shahlo Karimova', 'Lola Rahimova', 'Nigora Toshmatova', 'Ozoda Umarova', 'Parvin Xolmatova', 'Qunduz Ergasheva', 'Robiya Mirzayeva', 'Sabohat Qodirova', 'Tabassum Salimova', 'Umida Nazarova', 'Venera Yuldasheva', 'Xurshida Abdullayeva']
  }
};

let currentSvcType = '';
let currentSvcPros = [];

function generatePros(type) {
  const d = SVC_DATA[type];
  const count = Math.floor(Math.random() * 27) + 4; // 4 to 30
  const pros = [];
  for (let i = 0; i < count; i++) {
    pros.push({
      name: d.names[i % d.names.length] + (i >= d.names.length ? ' ' + ['A', 'B', 'C', 'D', 'E', 'F'][i % 6] + '.' : ''),
      spec: d.specs[i % d.specs.length],
      avatar: AVATARS[i % AVATARS.length],
      cover: COVERS[i % COVERS.length],
      rating: (4 + Math.random()).toFixed(1),
      exp: Math.floor(2 + Math.random() * 13) + ' yil',
      price: (Math.floor(5 + Math.random() * 20) * 10000).toLocaleString() + " so'm",
      phone: '+998 9' + Math.floor(Math.random() * 10) + ' ' + Math.floor(100 + Math.random() * 900) + ' ' + Math.floor(10 + Math.random() * 90) + ' ' + Math.floor(10 + Math.random() * 90),
      badge: BADGES_T[i % BADGES_T.length],
      color: ['#7c6aff', '#00c4e8', '#00ff88', '#ff00ff', '#ffc800', '#ff6688'][i % 6],
      completedJobs: Math.floor(20 + Math.random() * 500),
      status: Math.random() > 0.2 ? 'Online' : 'Band'
    });
  }
  return pros;
}

function renderProCard(p) {
  const badgeHtml = p.badge ? `<div class="pro-badge ${p.badge}" style="position:absolute;top:12px;right:12px;padding:5px 12px;border-radius:10px;font-size:0.75rem;font-weight:900;color:#fff;background:${p.badge === 'top' ? 'linear-gradient(135deg,#ffc800,#ff8800)' : p.badge === 'new' ? 'linear-gradient(135deg,#00ccff,#0066ff)' : 'linear-gradient(135deg,#ff00ff,#cc00cc)'};box-shadow:0 4px 15px rgba(0,0,0,0.5);z-index:10;border:1px solid rgba(255,255,255,0.2);letter-spacing:0.5px">${p.badge === 'top' ? '⭐ TOP' : p.badge === 'new' ? '🆕 YANGI' : '💎 PRO'}</div>` : '';

  const statusHtml = `<div style="position:absolute;bottom:0;right:0;width:22px;height:22px;border-radius:50%;background:${p.status === 'Online' ? '#00ff88' : '#ff3366'};border:4px solid var(--bg);box-shadow:0 0 12px ${p.status === 'Online' ? 'rgba(0,255,136,0.6)' : 'rgba(255,51,102,0.6)'}" title="${p.status}"></div>`;

  return `
  <div class="pro-card" style="background:linear-gradient(145deg, rgba(25,25,40,0.95), rgba(15,15,25,0.98));border:1px solid rgba(255,255,255,0.08);border-radius:28px;overflow:hidden;transition:all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);box-shadow:0 15px 35px rgba(0,0,0,0.5);position:relative;display:flex;flex-direction:column;height:100%" onmouseover="this.style.transform='translateY(-12px) scale(1.02)';this.style.boxShadow='0 25px 50px ${p.color}40';this.style.borderColor='${p.color}80';this.querySelector('.pro-cover-img').style.transform='scale(1.15)'" onmouseout="this.style.transform='none';this.style.boxShadow='0 15px 35px rgba(0,0,0,0.5)';this.style.borderColor='rgba(255,255,255,0.08)';this.querySelector('.pro-cover-img').style.transform='scale(1)'">
    
    <div style="height:150px;position:relative;overflow:hidden;border-bottom:2px solid ${p.color}50">
      <img src="${p.cover}" class="pro-cover-img" style="width:100%;height:100%;object-fit:cover;transition:transform 0.6s ease">
      <div style="position:absolute;inset:0;background:linear-gradient(to top, rgba(15,15,25,1) 0%, rgba(15,15,25,0.2) 60%, transparent 100%)"></div>
      ${badgeHtml}
    </div>
    
    <div style="padding:0 24px 28px;position:relative;flex:1;display:flex;flex-direction:column;">
      <div style="position:relative;width:100px;height:100px;margin:-50px auto 16px;border-radius:50%;padding:4px;background:linear-gradient(135deg, ${p.color}, transparent);box-shadow:0 12px 30px rgba(0,0,0,0.6), 0 0 20px ${p.color}50;z-index:2">
        <img src="${p.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;border:4px solid #0f0f19">
        ${statusHtml}
      </div>
      
      <div style="text-align:center;margin-bottom:22px">
        <h3 style="color:#fff;font-size:1.5rem;font-weight:900;margin-bottom:6px;text-shadow:0 2px 10px rgba(0,0,0,0.5);letter-spacing:-0.5px">${p.name}</h3>
        <div style="display:inline-block;padding:6px 16px;background:${p.color}20;border:1px solid ${p.color}60;border-radius:100px;color:${p.color};font-size:0.85rem;font-weight:800;letter-spacing:1px;box-shadow:0 0 15px ${p.color}20">${p.spec}</div>
      </div>
      
      <div style="display:grid;grid-template-columns:repeat(3, 1fr);gap:8px;margin-bottom:26px;background:rgba(0,0,0,0.4);padding:18px 10px;border-radius:20px;border:1px solid rgba(255,255,255,0.05);box-shadow:inset 0 5px 15px rgba(0,0,0,0.5)">
        <div style="text-align:center">
          <div style="display:flex;justify-content:center;align-items:center;height:26px;margin-bottom:6px;color:#ffc800;filter:drop-shadow(0 2px 5px rgba(255,200,0,0.5))">${getStatIcon('rating', 22)}</div>
          <div style="color:#fff;font-weight:900;font-size:1.15rem">${p.rating}</div>
          <div style="color:#888;font-size:0.65rem;text-transform:uppercase;letter-spacing:1px;margin-top:4px;font-weight:700">Baho</div>
        </div>
        <div style="text-align:center;border-left:1px solid rgba(255,255,255,0.1);border-right:1px solid rgba(255,255,255,0.1)">
          <div style="display:flex;justify-content:center;align-items:center;height:26px;margin-bottom:6px;color:#00ff88;filter:drop-shadow(0 2px 5px rgba(0,255,136,0.5))">${getStatIcon('experience', 22)}</div>
          <div style="color:#fff;font-weight:900;font-size:1.15rem">${p.exp}</div>
          <div style="color:#888;font-size:0.65rem;text-transform:uppercase;letter-spacing:1px;margin-top:4px;font-weight:700">Tajriba</div>
        </div>
        <div style="text-align:center">
          <div style="display:flex;justify-content:center;align-items:center;height:26px;margin-bottom:6px;color:#00ccff;filter:drop-shadow(0 2px 5px rgba(0,200,255,0.5))">${getStatIcon('jobs', 22)}</div>
          <div style="color:#fff;font-weight:900;font-size:1.15rem">${p.completedJobs}</div>
          <div style="color:#888;font-size:0.65rem;text-transform:uppercase;letter-spacing:1px;margin-top:4px;font-weight:700">Ishlar</div>
        </div>
      </div>
      
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;padding:0 8px;background:linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent);border-radius:10px">
        <div style="color:#aaa;font-size:0.85rem;font-weight:700;letter-spacing:0.5px;text-transform:uppercase">Xizmat narxi:</div>
        <div style="color:#00ff88;font-size:1.25rem;font-weight:900;text-shadow:0 0 10px rgba(0,255,136,0.4)">${p.price}</div>
      </div>
      
      <div style="display:flex;gap:14px;margin-top:auto">
        <button style="flex:1;background:linear-gradient(135deg, ${p.color}, ${p.color}dd);border:1px solid ${p.color};padding:16px;border-radius:16px;color:#fff;font-weight:900;font-size:1rem;cursor:pointer;transition:all 0.3s;box-shadow:0 10px 25px ${p.color}50;display:flex;align-items:center;justify-content:center;gap:10px;text-transform:uppercase;letter-spacing:1px" onmouseover="this.style.transform='translateY(-4px)';this.style.boxShadow='0 15px 35px ${p.color}70';this.style.filter='brightness(1.1)'" onmouseout="this.style.transform='none';this.style.boxShadow='0 10px 25px ${p.color}50';this.style.filter='none'" onclick="alert('📞 Mutaxassis chaqirilmoqda:\
\
Mutaxassis: ${p.name}\
Tel: ${p.phone}')">
          <span style="font-size:1.3rem">📞</span> Chaqirish
        </button>
        <button style="width:55px;height:55px;background:rgba(255,255,255,0.05);border:2px solid rgba(255,255,255,0.1);border-radius:16px;color:#fff;font-size:1.3rem;cursor:pointer;transition:all 0.3s;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(0,0,0,0.3)" onmouseover="this.style.background='rgba(255,255,255,0.1)';this.style.transform='translateY(-4px)';this.style.borderColor='rgba(255,255,255,0.3)'" onmouseout="this.style.background='rgba(255,255,255,0.05)';this.style.transform='none';this.style.borderColor='rgba(255,255,255,0.1)'" title="To'liq ma'lumot" onclick="alert('Mutaxassis haqida to'liq ma'lumot:\
\
👤 Ism: ${p.name}\
💼 Kasb: ${p.spec}\
⭐ Reyting: ${p.rating}\
🏆 Tajriba: ${p.exp}\
✅ Bajarilgan ishlar: ${p.completedJobs}\
💰 Narx: ${p.price}\
📞 Tel: ${p.phone}\
🔴 Status: ${p.status}')">
          ℹ️
        </button>
      </div>
    </div>
  </div>`;
}

function openServiceModal(type) {
  currentSvcType = type;
  const d = SVC_DATA[type];
  currentSvcPros = generatePros(type);
  const modalIcon = document.getElementById('svcModalIcon');
  if (modalIcon) modalIcon.innerHTML = getServiceIcon(d.icon, 42);
  document.getElementById('svcModalTitle').textContent = d.title;
  document.getElementById('svcModalCount').textContent = currentSvcPros.length + ' ta mutaxassis topildi';
  document.getElementById('svcSearchInput').value = '';
  document.getElementById('svcModalGrid').innerHTML = currentSvcPros.map(renderProCard).join('');

  // Modal dizaynini yaxshilash
  const grid = document.getElementById('svcModalGrid');
  grid.style.display = 'grid';
  grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(320px, 1fr))';
  grid.style.gap = '30px';
  grid.style.padding = '20px 10px 40px';

  const overlay = document.getElementById('svcModalOverlay');
  overlay.classList.add('active');
  const modal = overlay.querySelector('.svc-modal');
  modal.style.background = 'rgba(15,15,25,0.95)';
  modal.style.backdropFilter = 'blur(20px)';
  modal.style.border = '1px solid rgba(255,255,255,0.1)';
  modal.style.boxShadow = '0 30px 60px rgba(0,0,0,0.8), 0 0 40px rgba(0,200,255,0.1)';
  modal.style.maxWidth = '1400px';
  modal.style.width = '95%';
  modal.style.borderRadius = '32px';

  document.body.style.overflow = 'hidden';
}

function closeServiceModal() {
  document.getElementById('svcModalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function filterServicePros() {
  const q = document.getElementById('svcSearchInput').value.toLowerCase();
  const filtered = currentSvcPros.filter(p => p.name.toLowerCase().includes(q) || p.spec.toLowerCase().includes(q));
  document.getElementById('svcModalGrid').innerHTML = filtered.length ? filtered.map(renderProCard).join('') : '<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:#888;background:rgba(255,255,255,0.02);border-radius:24px;border:1px dashed rgba(255,255,255,0.1)"><div style="font-size:4rem;margin-bottom:20px;filter:drop-shadow(0 10px 20px rgba(0,0,0,0.5))">🔍</div><h3 style="color:#fff;font-size:1.8rem;margin-bottom:10px">Hech narsa topilmadi</h3><p style="font-size:1.1rem">Boshqa so\'z bilan qidirib ko\'ring</p></div>';
}

document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeServiceModal(); });

// ===== YORDAM SAHIFASI =====
function renderYordam() {
  document.getElementById('yordamContent').innerHTML = `
    <div style="position:relative;padding:80px 30px;text-align:center;border-radius:40px;overflow:hidden;margin-bottom:50px;box-shadow:0 25px 60px rgba(0,0,0,0.6)">
      <div style="position:absolute;inset:0;background:linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(236,72,153,0.2) 100%);z-index:0"></div>
      <div style="position:absolute;inset:0;background-image:url('https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&q=80');background-size:cover;background-position:center;opacity:0.15;z-index:0;mix-blend-mode:overlay"></div>
      
      <div style="position:absolute;width:400px;height:400px;border-radius:50%;background:radial-gradient(circle, rgba(0,255,136,0.25), transparent 70%);top:-150px;left:-100px;animation:spin 15s linear infinite;z-index:0;filter:blur(20px)"></div>
      <div style="position:absolute;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle, rgba(0,200,255,0.2), transparent 70%);bottom:-200px;right:-150px;animation:spin 20s linear infinite reverse;z-index:0;filter:blur(20px)"></div>
      
      <div style="position:relative;z-index:1">
        <div style="width:100px;height:100px;background:linear-gradient(135deg, #00ff88, #00ccff);border-radius:30px;display:flex;align-items:center;justify-content:center;font-size:3.5rem;margin:0 auto 25px;box-shadow:0 20px 45px rgba(0,255,136,0.5), inset 0 0 0 3px rgba(255,255,255,0.4);transform:rotate(-10deg);transition:transform 0.5s" onmouseover="this.style.transform='rotate(10deg) scale(1.1)'" onmouseout="this.style.transform='rotate(-10deg) scale(1)'">🆘</div>
        <h2 class="neon-text" style="font-size:3.8rem;font-weight:900;margin-bottom:20px;line-height:1.1;letter-spacing:-1.5px;text-shadow:0 10px 30px rgba(0,0,0,0.8)">Sizga qanday<br><span style="color:#00ff88">yordam</span> bera olamiz?</h2>
        <p style="color:#cbd5e1;font-size:1.25rem;max-width:650px;margin:0 auto 40px;line-height:1.7;font-weight:500;text-shadow:0 2px 10px rgba(0,0,0,0.8)">EduBot daxshatli platformasi bo'yicha barcha savollaringizga tez va aniq javob toping. Biz siz uchun 24/7 xizmatdamiz.</p>
        
        <div style="position:relative;max-width:700px;margin:0 auto;background:rgba(15,23,42,0.85);border:2px solid rgba(0,255,136,0.4);border-radius:100px;padding:10px 10px 10px 30px;display:flex;align-items:center;box-shadow:0 20px 50px rgba(0,0,0,0.5), 0 0 30px rgba(0,255,136,0.2);backdrop-filter:blur(15px)">
          <span style="font-size:1.8rem;margin-right:15px;color:#00ff88;filter:drop-shadow(0 0 5px rgba(0,255,136,0.5))">🔍</span>
          <input type="text" placeholder="Savolingizni yoki muammoni yozing..." oninput="filterFAQ(this.value)" style="flex:1;background:transparent;border:none;color:#fff;font-size:1.2rem;outline:none;padding:15px 0;font-weight:500">
          <button style="background:linear-gradient(135deg, #00ff88, #00ccff);border:none;padding:18px 40px;border-radius:100px;color:#000;font-weight:900;font-size:1.1rem;cursor:pointer;box-shadow:0 10px 25px rgba(0,255,136,0.5);transition:all 0.3s;letter-spacing:1px;text-transform:uppercase" onmouseover="this.style.transform='scale(1.05)';this.style.boxShadow='0 15px 35px rgba(0,255,136,0.7)'" onmouseout="this.style.transform='scale(1)';this.style.boxShadow='0 10px 25px rgba(0,255,136,0.5)'">Qidirish</button>
        </div>
      </div>
    </div>

    <div style="display:flex;align-items:center;gap:18px;margin-bottom:30px">
      <div style="width:14px;height:45px;background:linear-gradient(180deg, #00ff88, #00ccff);border-radius:8px;box-shadow:0 0 20px rgba(0,255,136,0.7)"></div>
      <h2 style="font-size:2.4rem;font-weight:900;color:#fff;letter-spacing:-1px;text-shadow:0 5px 15px rgba(0,0,0,0.5)">❓ Ko'p so'raladigan savollar</h2>
    </div>
    
    <div class="faq-container" id="faqList" style="display:flex;flex-direction:column;gap:20px;margin-bottom:60px">
      ${[
      ["🎓 EduBot platformasi o'zi nima va qanday ishlaydi?", "EduBot — bu O'zbekistonning eng ilg'or AI ta'lim platformasi. Bu yerda siz AI o'qituvchi bilan suhbatlashishingiz, 15 dan ortiq fanlardan interaktiv testlar yechishingiz, XP ballar yig'ib reytingda ko'tarilishingiz va boshqa foydalanuvchilar bilan 1v1 bilimlar jangida bellashishingiz mumkin. Platforma o'rganishni daxshatli o'yinga aylantiradi!"],
      ["💎 Premium obuna menga qanday afzalliklar beradi?", "Premium obuna sizga cheksiz AI Chat (kunlik limitsiz), shaxsiy AI mentor, AI Quiz Generator orqali istalgan mavzuda testlar yaratish, eksklyuziv video darslar, oflayn rejim va maxsus VIP nishon (badge) kabi daxshatli imkoniyatlarni taqdim etadi! Sizning o'sish tezligingiz 10 barobarga oshadi!"],
      ["⚔️ 1v1 Bilimlar Jangi qanday ishlaydi va reytingga ta'siri?", "Jang sahifasiga kirib, raqib qidirasiz yoki do'stingizni chaqirasiz. Ikkalangizga bir xil vaqtda bir xil qiyinlikdagi daxshat savollar beriladi. Kim tez va to'g'ri topsa, o'sha g'olib bo'ladi va eng katta reyting ballari hamda maxsus XP larni qo'lga kiritadi! Bu adrenalin va bilim charxlash uchun eng zo'r usul!"],
      ["🏆 Reytingda qanday qilib 1-o'ringa chiqib, chempion bo'lish mumkin?", "Har kuni platformaga kiring (Streak saqlang), kunlik daxshat missiyalarni (Quests) 100% bajaring, qiyin kurslarni o'zlashtiring va eng asosiysi 1v1 janglarda faqat g'alaba qozoning. Qanchalik faol bo'lsangiz, shuncha tez TOP-1 ga chiqasiz va afsonaga aylanasiz!"]
    ].map(([q, a]) => `
        <div class="faq-item" style="background:linear-gradient(145deg, rgba(25,25,40,0.8), rgba(15,15,25,0.9));border:1px solid rgba(255,255,255,0.08);border-radius:24px;overflow:hidden;transition:all 0.4s;box-shadow:0 10px 25px rgba(0,0,0,0.3)">
          <button class="faq-question" onclick="toggleFAQ(this)" style="width:100%;text-align:left;background:transparent;border:none;padding:26px 30px;color:#fff;font-size:1.25rem;font-weight:800;cursor:pointer;display:flex;justify-content:space-between;align-items:center;outline:none;transition:color 0.3s" onmouseover="this.style.color='#00ff88'" onmouseout="this.style.color=''">
            ${q}
            <div class="faq-arrow-box" style="width:40px;height:40px;border-radius:50%;background:rgba(0,255,136,0.1);display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.4s;border:1px solid rgba(0,255,136,0.3)">
              <span class="faq-arrow" style="color:#00ff88;transition:transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);font-size:1.1rem">▼</span>
            </div>
          </button>
          <div class="faq-answer" style="padding:0 30px;max-height:0;overflow:hidden;transition:all 0.5s cubic-bezier(0, 1, 0, 1);opacity:0;color:#cbd5e1;line-height:1.8;font-size:1.1rem;font-weight:500">
            <div style="padding-bottom:30px;border-top:1px solid rgba(255,255,255,0.08);margin-top:5px;padding-top:25px">${a}</div>
          </div>
        </div>
      `).join('')}
    </div>

    <div style="display:flex;align-items:center;gap:18px;margin-bottom:30px">
      <div style="width:14px;height:45px;background:linear-gradient(180deg, #ffc800, #ff6688);border-radius:8px;box-shadow:0 0 20px rgba(255,200,0,0.7)"></div>
      <h2 style="font-size:2.4rem;font-weight:900;color:#fff;letter-spacing:-1px;text-shadow:0 5px 15px rgba(0,0,0,0.5)">📱 Biz bilan daxshat aloqa</h2>
    </div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:25px;margin-bottom:60px">
      <div style="background:linear-gradient(145deg, rgba(30,40,70,0.85), rgba(15,20,35,0.95));border:1px solid rgba(0,200,255,0.4);border-radius:30px;padding:35px 25px;text-align:center;box-shadow:0 20px 45px rgba(0,0,0,0.4);transition:all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)" onmouseover="this.style.transform='translateY(-15px)';this.style.boxShadow='0 30px 60px rgba(0,200,255,0.25)';this.style.borderColor='rgba(0,200,255,0.8)'" onmouseout="this.style.transform='none';this.style.boxShadow='0 20px 45px rgba(0,0,0,0.4)';this.style.borderColor='rgba(0,200,255,0.4)'">
        <div style="width:85px;height:85px;background:linear-gradient(135deg, rgba(0,200,255,0.2), rgba(0,100,255,0.3));border:2px solid rgba(0,200,255,0.6);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2.5rem;margin:0 auto 25px;box-shadow:0 10px 25px rgba(0,200,255,0.4)">📞</div>
        <div style="font-weight:800;color:#fff;margin-bottom:10px;font-size:1.3rem;letter-spacing:0.5px;text-transform:uppercase">Ishonch telefoni</div>
        <div style="color:#00ccff;font-weight:900;font-size:1.7rem;margin-bottom:10px;text-shadow:0 0 15px rgba(0,200,255,0.5)">+998 71 200 00 00</div>
        <div style="color:#cbd5e1;font-size:0.95rem;font-weight:600">Har kuni 09:00 dan 20:00 gacha</div>
      </div>
      
      <div style="background:linear-gradient(145deg, rgba(20,50,40,0.85), rgba(10,25,20,0.95));border:1px solid rgba(0,255,136,0.4);border-radius:30px;padding:35px 25px;text-align:center;box-shadow:0 20px 45px rgba(0,0,0,0.4);transition:all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)" onmouseover="this.style.transform='translateY(-15px)';this.style.boxShadow='0 30px 60px rgba(0,255,136,0.25)';this.style.borderColor='rgba(0,255,136,0.8)'" onmouseout="this.style.transform='none';this.style.boxShadow='0 20px 45px rgba(0,0,0,0.4)';this.style.borderColor='rgba(0,255,136,0.4)'">
        <div style="width:85px;height:85px;background:linear-gradient(135deg, rgba(0,255,136,0.2), rgba(0,150,80,0.3));border:2px solid rgba(0,255,136,0.6);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2.5rem;margin:0 auto 25px;box-shadow:0 10px 25px rgba(0,255,136,0.4)">💬</div>
        <div style="font-weight:800;color:#fff;margin-bottom:10px;font-size:1.3rem;letter-spacing:0.5px;text-transform:uppercase">Telegram Daxshat Support</div>
        <div style="color:#00ff88;font-weight:900;font-size:1.7rem;margin-bottom:10px;text-shadow:0 0 15px rgba(0,255,136,0.5)">@edubot_help</div>
        <div style="color:#cbd5e1;font-size:0.95rem;font-weight:600">24/7 tezkor va aniq javoblar</div>
      </div>
      
      <div style="background:linear-gradient(145deg, rgba(60,20,50,0.85), rgba(30,10,25,0.95));border:1px solid rgba(255,0,255,0.4);border-radius:30px;padding:35px 25px;text-align:center;box-shadow:0 20px 45px rgba(0,0,0,0.4);transition:all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)" onmouseover="this.style.transform='translateY(-15px)';this.style.boxShadow='0 30px 60px rgba(255,0,255,0.25)';this.style.borderColor='rgba(255,0,255,0.8)'" onmouseout="this.style.transform='none';this.style.boxShadow='0 20px 45px rgba(0,0,0,0.4)';this.style.borderColor='rgba(255,0,255,0.4)'">
        <div style="width:85px;height:85px;background:linear-gradient(135deg, rgba(255,0,255,0.2), rgba(150,0,150,0.3));border:2px solid rgba(255,0,255,0.6);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2.5rem;margin:0 auto 25px;box-shadow:0 10px 25px rgba(255,0,255,0.4)">✉️</div>
        <div style="font-weight:800;color:#fff;margin-bottom:10px;font-size:1.3rem;letter-spacing:0.5px;text-transform:uppercase">Elektron pochta</div>
        <div style="color:#ff00ff;font-weight:900;font-size:1.4rem;margin-bottom:10px;text-shadow:0 0 15px rgba(255,0,255,0.5)">support@edubot.uz</div>
        <div style="color:#cbd5e1;font-size:0.95rem;font-weight:600">Rasmiy murojaatlar uchun</div>
      </div>
    </div>

    <div style="background:linear-gradient(135deg, rgba(15,15,30,0.95), rgba(25,25,45,0.98));border:2px solid rgba(124,106,255,0.4);border-radius:40px;padding:50px 30px;text-align:center;position:relative;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,0.6), inset 0 0 50px rgba(124,106,255,0.1)">
      <div style="position:absolute;top:0;left:0;width:100%;height:6px;background:linear-gradient(90deg, #00ff88, #00ccff, #ff00ff, #ffc800);box-shadow:0 0 20px rgba(255,255,255,0.5)"></div>
      <div style="position:absolute;width:300px;height:300px;background:radial-gradient(circle, rgba(124,106,255,0.25), transparent 70%);top:-150px;left:-150px;border-radius:50%;filter:blur(20px)"></div>
      <div style="position:absolute;width:300px;height:300px;background:radial-gradient(circle, rgba(255,0,255,0.2), transparent 70%);bottom:-150px;right:-150px;border-radius:50%;filter:blur(20px)"></div>
      
      <div style="width:110px;height:110px;background:linear-gradient(135deg, #1e1b4b, #312e81);border:4px solid #6366f1;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:3.5rem;margin:0 auto 30px;box-shadow:0 0 40px rgba(99,102,241,0.6);position:relative;z-index:1;animation:pulse 3s infinite">🤖</div>
      
      <h3 style="color:#fff;font-weight:900;font-size:2.6rem;margin-bottom:15px;letter-spacing:-1px;text-shadow:0 5px 15px rgba(0,0,0,0.8)">Daxshat AI O'qituvchi bilan suhbat</h3>
      <p style="color:#cbd5e1;font-size:1.25rem;max-width:650px;margin:0 auto 35px;line-height:1.7;font-weight:500;text-shadow:0 2px 10px rgba(0,0,0,0.5)">EduBot AI sizning barcha qiyin savollaringizga soniyalar ichida mukammal va daxshat darajada to'g'ri javob beradi. Uni hoziroq sinab ko'ring va o'z bilimingizni portlating!</p>
      
      <button onclick="showPage('chat',document.querySelectorAll('.nav-item')[5])" style="background:linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);background-size:200% 200%;border:none;padding:22px 50px;border-radius:100px;color:#fff;font-weight:900;font-size:1.25rem;cursor:pointer;box-shadow:0 15px 40px rgba(99,102,241,0.6);transition:all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);display:inline-flex;align-items:center;gap:12px;letter-spacing:1px;text-transform:uppercase;animation:gradientMove 5s ease infinite" onmouseover="this.style.transform='translateY(-8px) scale(1.05)';this.style.boxShadow='0 25px 50px rgba(236,72,153,0.7)'" onmouseout="this.style.transform='none';this.style.boxShadow='0 15px 40px rgba(99,102,241,0.6)'">
        <span style="font-size:1.6rem;filter:drop-shadow(0 0 5px rgba(255,255,255,0.8))">⚡</span> AI Chat ga kiring
      </button>
    </div>
    
    <style>
      @keyframes gradientMove {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      @keyframes pulse {
        0% { transform: scale(1); box-shadow: 0 0 40px rgba(99,102,241,0.6); }
        50% { transform: scale(1.05); box-shadow: 0 0 60px rgba(99,102,241,0.9), 0 0 20px rgba(255,0,255,0.5); }
        100% { transform: scale(1); box-shadow: 0 0 40px rgba(99,102,241,0.6); }
      }
    </style>
  `;
}

function toggleFAQ(btn) {
  const item = btn.parentElement;
  const answer = item.querySelector('.faq-answer');
  const arrow = item.querySelector('.faq-arrow');
  const arrowBox = item.querySelector('.faq-arrow-box');
  const wasOpen = item.classList.contains('open');

  document.querySelectorAll('.faq-item').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.faq-answer').style.maxHeight = '0';
    i.querySelector('.faq-answer').style.opacity = '0';
    i.querySelector('.faq-arrow').style.transform = 'rotate(0deg)';
    i.querySelector('.faq-arrow-box').style.background = 'rgba(0,255,136,0.1)';
    i.style.borderColor = 'rgba(255,255,255,0.08)';
    i.style.boxShadow = '0 10px 25px rgba(0,0,0,0.3)';
  });

  if (!wasOpen) {
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
    answer.style.opacity = '1';
    arrow.style.transform = 'rotate(180deg)';
    arrowBox.style.background = 'rgba(0,255,136,0.3)';
    item.style.borderColor = '#00ff88';
    item.style.boxShadow = '0 15px 40px rgba(0,255,136,0.15)';
  }
}

function filterFAQ(q) {
  q = q.toLowerCase();
  document.querySelectorAll('.faq-item').forEach(item => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(q) ? '' : 'none';
  });
}
