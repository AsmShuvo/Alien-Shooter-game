
(function(){
  const $ = s => document.querySelector(s);
  const tabReg = $('#tab-register'), tabLogin = $('#tab-login');
  const formReg = $('#form-register'), formLogin = $('#form-login');
  const regError = $('#regError'), loginError = $('#loginError');
  function loadUsers(){ return JSON.parse(localStorage.getItem('users')||'[]'); }
  function saveUsers(u){ localStorage.setItem('users', JSON.stringify(u)); }
  tabReg.addEventListener('click', ()=>{ tabReg.classList.add('active'); tabLogin.classList.remove('active'); formReg.classList.remove('hidden'); formLogin.classList.add('hidden'); });
  tabLogin.addEventListener('click', ()=>{ tabLogin.classList.add('active'); tabReg.classList.remove('active'); formLogin.classList.remove('hidden'); formReg.classList.add('hidden'); });
  formReg.addEventListener('submit', (e)=>{ e.preventDefault(); regError.textContent=''; const name=$('#regName').value.trim(); const phone=$('#regPhone').value.trim(); const email=$('#regEmail').value.trim().toLowerCase(); const pw=$('#regPassword').value; if(!name){ regError.textContent='Enter name'; return; } if(!/^([+\d][\d \-]{6,})$/.test(phone)){ regError.textContent='Enter valid phone'; return; } if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ regError.textContent='Enter valid email'; return; } if(pw.length<4){ regError.textContent='Password min 4'; return; } const users=loadUsers(); if(users.find(u=>u.email===email)){ regError.textContent='Email already registered'; return; } users.push({name,phone,email,password:pw,highscore:0}); saveUsers(users); localStorage.setItem('currentUser', email); window.location.href='game.html'; });
  formLogin.addEventListener('submit', (e)=>{ e.preventDefault(); loginError.textContent=''; const email=$('#loginEmail').value.trim().toLowerCase(); const pw=$('#loginPassword').value; const users=loadUsers(); const user=users.find(u=>u.email===email); if(!user){ loginError.textContent='No account found'; return; } if(user.password !== pw){ loginError.textContent='Incorrect password'; return; } localStorage.setItem('currentUser', email); window.location.href='game.html'; });
})();
