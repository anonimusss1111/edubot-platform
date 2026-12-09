// EduBot - Barcha endpointlarni test qilish
const http = require('http');

let passed = 0, failed = 0;

function req(method, path, body, token, label, timeout, cb) {
  const b = body ? JSON.stringify(body) : null;
  const h = { 'Content-Type': 'application/json' };
  if (token) h['Authorization'] = 'Bearer ' + token;
  if (b) h['Content-Length'] = Buffer.byteLength(b);
  const r = http.request({ hostname: 'localhost', port: 5000, path, method, headers: h }, res => {
    let d = '';
    res.on('data', c => d += c);
    res.on('end', () => {
      try { cb(res.statusCode, JSON.parse(d)); }
      catch (e) { cb(res.statusCode, { raw: d.slice(0, 100) }); }
    });
  });
  r.setTimeout(timeout || 10000, () => {
    console.log(`  ⏱  ${label}: TIMEOUT`); failed++;
    r.destroy();
  });
  r.on('error', e => { console.log(`  💥 ${label}: ${e.message}`); failed++; });
  if (b) r.write(b);
  r.end();
}

function ok(label, cond, detail) {
  if (cond) { console.log(`  ✅ ${label}${detail ? ': ' + detail : ''}`); passed++; }
  else       { console.log(`  ❌ ${label}${detail ? ': ' + detail : ''}`); failed++; }
}

console.log('\n🧪 EduBot API - To\'liq test\n');

// 1. Health
req('GET', '/api/health', null, null, 'Health', 5000, (s, d) => {
  ok('Health', s === 200 && d.status === 'OK', 'MongoDB: ' + d.mongodb);

  // 2. Student login
  req('POST', '/api/auth/login', { email: 'test@test.com', password: 'test123' }, null, 'Login', 8000, (s, d) => {
    ok('Student login', s === 200 && d.token, 'Foydalanuvchi: ' + d.user?.name);
    const tok = d.token;

    req('GET', '/api/auth/me',              null, tok, '/me',         5000, (s,d) => ok('/me endpoint',    s===200, d.user?.name));
    req('GET', '/api/users/leaderboard',    null, tok, 'Leaderboard', 5000, (s,d) => ok('Leaderboard',     s===200, d.users?.length + ' nafar'));
    req('GET', '/api/users/progress',       null, tok, 'Progress',    5000, (s,d) => ok('Progress',        s===200, 'XP: ' + d.xp));
    req('GET', '/api/notes',                null, tok, 'Notes',       5000, (s,d) => ok('Notes',           s===200, d.notes?.length + ' ta'));
    req('GET', '/api/goals',                null, tok, 'Goals',       5000, (s,d) => ok('Goals',           s===200, d.goals?.length + ' ta'));
    req('GET', '/api/mistakes',             null, tok, 'Mistakes',    5000, (s,d) => ok('Mistakes',        s===200, d.mistakes?.length + ' ta'));
    req('GET', '/api/quests',               null, tok, 'Quests',      5000, (s,d) => ok('Quests',          s===200, (Array.isArray(d)?d.length:0) + ' ta missiya'));

    req('POST', '/api/ai/chat', { message: '2+2 necha?' }, tok, 'AI Chat', 25000, (s, d) => {
      ok('AI Chat', s === 200 && d.reply, d.reply ? d.reply.slice(0, 50) + '...' : d.message);
    });

    req('POST', '/api/battle/create', { subject: 'Matematika' }, tok, 'Battle', 50000, (s, d) => {
      ok('Battle yaratish', s === 200 && d.code, d.code ? 'Kod: ' + d.code + ', ' + d.questionCount + ' savol' : d.message?.slice(0, 60));

      // TTS
      req('GET', '/api/ai/tts?text=Salom+dunyo', null, null, 'TTS', 20000, (s, d) => {
        ok('TTS ovoz', s === 200, 'Audio qaytdi');

        // Admin test
        req('POST', '/api/auth/login', { email: 'admin@edubot.uz', password: 'Admin123!' }, null, 'Admin login', 8000, (s, d) => {
          ok('Admin login', s === 200 && d.user?.role === 'admin', 'Rol: ' + d.user?.role);
          const adm = d.token;
          req('GET', '/api/admin/stats', null, adm, 'Admin stats', 5000, (s, d) => {
            ok('Admin stats', s === 200, 'Jami users: ' + d.totalUsers);
            req('GET', '/api/admin/users', null, adm, 'Admin users', 5000, (s, d) => {
              ok('Admin users', s === 200, d.users?.length + ' ta foydalanuvchi');

              // Natija
              setTimeout(() => {
                console.log('\n' + '─'.repeat(40));
                console.log(`✅ O'tdi: ${passed} | ❌ Muvaffaqiyatsiz: ${failed}`);
                console.log(failed === 0 ? '\n🎉 Barcha testlar o\'tdi!' : '\n⚠️  Ba\'zi testlar muvaffaqiyatsiz!');
              }, 500);
            });
          });
        });
      });
    });
  });
});
