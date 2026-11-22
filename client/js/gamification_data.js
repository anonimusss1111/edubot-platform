// ===== BADGES SYSTEM =====
const ALL_BADGES = [
  // ===== XP MEDALLAR =====
  { id: 'first_login', icon: '🌟', name: 'Yangi boshlovchi', desc: 'Platformaga qo\'shildi', rarity: 'common', check: () => true },
  { id: 'xp_50', icon: '⚡', name: '50 XP', desc: '50 XP toplash', rarity: 'common', check: () => totalXP() >= 50 },
  { id: 'xp_100', icon: '🔋', name: '100 XP', desc: '100 XP toplash', rarity: 'common', check: () => totalXP() >= 100 },
  { id: 'xp_250', icon: '💫', name: '250 XP', desc: '250 XP toplash', rarity: 'uncommon', check: () => totalXP() >= 250 },
  { id: 'xp_500', icon: '🔥', name: '500 XP Club', desc: '500 XP toplash', rarity: 'uncommon', check: () => totalXP() >= 500 },
  { id: 'xp_1000', icon: '💎', name: '1000 XP', desc: '1000 XP toplash', rarity: 'rare', check: () => totalXP() >= 1000 },
  { id: 'xp_2000', icon: '👑', name: 'XP Qirol', desc: '2000 XP toplash', rarity: 'epic', check: () => totalXP() >= 2000 },
  { id: 'xp_5000', icon: '🌌', name: 'XP Afsonasi', desc: '5000 XP toplash', rarity: 'legendary', check: () => totalXP() >= 5000 },
  // ===== KURS MEDALLAR =====
  { id: 'first_lesson', icon: '📖', name: 'Birinchi qadam', desc: 'Birinchi darsni o\'tish', rarity: 'common', check: () => Object.values(getP()).some(c => c.done && c.done.length > 0) },
  { id: 'course_1', icon: '📚', name: 'Birinchi kurs', desc: '1 ta kursni tugatish', rarity: 'uncommon', check: () => doneCourses() >= 1 },
  { id: 'course_2', icon: '📗', name: 'Ikki kurs', desc: '2 ta kursni tugatish', rarity: 'rare', check: () => doneCourses() >= 2 },
  { id: 'course_3', icon: '🎓', name: 'Bilimdon', desc: '3 ta kursni tugatish', rarity: 'rare', check: () => doneCourses() >= 3 },
  { id: 'course_5', icon: '🏅', name: 'Super Talaba', desc: '5 ta kursni tugatish', rarity: 'epic', check: () => doneCourses() >= 5 },
  { id: 'course_all', icon: '🏆', name: 'To\'liq magistr', desc: 'Barcha kurslarni tugatish', rarity: 'legendary', check: () => doneCourses() >= 7 },
  // ===== TEST MEDALLAR =====
  { id: 'test_1', icon: '✅', name: 'Test ustasi', desc: '1 ta testni o\'tish', rarity: 'uncommon', check: () => doneTests() >= 1 },
  { id: 'test_3', icon: '📝', name: 'Test eksperti', desc: '3 ta testni o\'tish', rarity: 'rare', check: () => doneTests() >= 3 },
  { id: 'test_5', icon: '🧠', name: 'Super Test', desc: '5 ta testni o\'tish', rarity: 'epic', check: () => doneTests() >= 5 },
  { id: 'test_all', icon: '🎯', name: 'Test qiroli', desc: 'Barcha testlarni o\'tish', rarity: 'legendary', check: () => doneTests() >= 7 },
  // ===== LEVEL MEDALLAR =====
  { id: 'level_2', icon: '🥉', name: 'Level 2', desc: '2-levelga yetish', rarity: 'common', check: () => calcLevel(totalXP()) >= 2 },
  { id: 'level_5', icon: '🥈', name: 'Level 5', desc: '5-levelga yetish', rarity: 'uncommon', check: () => calcLevel(totalXP()) >= 5 },
  { id: 'level_10', icon: '🥇', name: 'Level 10', desc: '10-levelga yetish', rarity: 'rare', check: () => calcLevel(totalXP()) >= 10 },
  { id: 'level_20', icon: '🚀', name: 'Level 20', desc: '20-levelga yetish', rarity: 'epic', check: () => calcLevel(totalXP()) >= 20 },
  // ===== FAN MEDALLAR =====
  { id: 'math_done', icon: '📐', name: 'Matematik', desc: 'Matematika kursini tugatish', rarity: 'rare', check: () => getCP(1).passed },
  { id: 'eng_done', icon: '🇬🇧', name: 'Inglizchi', desc: 'Ingliz tili kursini tugatish', rarity: 'rare', check: () => getCP(2).passed },
  { id: 'phys_done', icon: '⚛️', name: 'Fizikchi', desc: 'Fizika kursini tugatish', rarity: 'rare', check: () => getCP(3).passed },
  { id: 'chem_done', icon: '🧪', name: 'Kimyogar', desc: 'Kimyo kursini tugatish', rarity: 'rare', check: () => getCP(4).passed },
  { id: 'hist_done', icon: '📜', name: 'Tarixchi', desc: 'Tarix kursini tugatish', rarity: 'rare', check: () => getCP(5).passed },
  { id: 'code_done', icon: '💻', name: 'Dasturchi', desc: 'Python kursini tugatish', rarity: 'rare', check: () => getCP(6).passed },
  { id: 'german_done', icon: '🇩🇪', name: 'Nemischa talaba', desc: 'Nemis tili kursini tugatish', rarity: 'epic', check: () => getCP(7).passed },
  // ===== MAXSUS MEDALLAR =====
  { id: 'night_owl', icon: '🦉', name: 'Tungi boyoʻq', desc: 'Kechki 22:00 dan keyin kirish', rarity: 'uncommon', check: () => new Date().getHours() >= 22 || new Date().getHours() < 4 },
  { id: 'early_bird', icon: '🌅', name: 'Erta turuvchi', desc: 'Ertalab 6:00 gacha kirish', rarity: 'uncommon', check: () => new Date().getHours() < 6 },
  { id: 'weekend', icon: '🎉', name: 'Dam olmaschi', desc: 'Dam olish kunida o\'qish', rarity: 'common', check: () => [0, 6].includes(new Date().getDay()) },
  { id: 'premium_member', icon: '💎', name: 'Premium a\'zo', desc: 'Faol PRO yoki VIP reja', rarity: 'epic', check: () => currentUser?.subscription?.expiresAt && new Date(currentUser.subscription.expiresAt) > new Date() },
];


