
(function(){
  const tbody = document.querySelector('#leaderboardTable tbody');
  const lb = JSON.parse(localStorage.getItem('leaderboard') || '[]');
  if(!lb || lb.length === 0){ tbody.innerHTML = '<tr><td colspan="4">No scores yet</td></tr>'; return; }
  lb.sort((a,b)=>b.score - a.score);
  lb.slice(0,50).forEach((entry,idx)=>{ const tr=document.createElement('tr'); tr.innerHTML = `<td>${idx+1}</td><td>${entry.name||''}</td><td>${entry.email}</td><td>${entry.score}</td>`; tbody.appendChild(tr); });
})();
