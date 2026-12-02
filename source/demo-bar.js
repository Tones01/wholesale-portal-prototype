(function () {
  var st = document.createElement('style');
  st.textContent = '#demo-bar{position:relative;z-index:41;background:#B3261E;color:#fff;text-align:center;padding:9px 16px;font:500 13px/1.4 "Hanken Grotesk",system-ui,sans-serif;letter-spacing:.01em}' +
    '#demo-bar strong{font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-right:8px}#demo-bar a{color:#fff;font-weight:700;text-decoration:underline;text-underline-offset:3px;margin-left:8px;white-space:nowrap}#demo-bar a:hover{opacity:.85}';
  document.head.appendChild(st);
  var bar = document.createElement('div');
  bar.id = 'demo-bar'; bar.setAttribute('role', 'note');
  bar.innerHTML = '<strong>Demo project · 19+</strong>Interactive prototype with sample data. Not a live ordering site, and no orders are placed.<a href="' + 'Start.html' + '">How it works \u2192</a>';
  document.body.insertBefore(bar, document.body.firstChild);

  // 19+ age gate
  var ok = false; try { ok = localStorage.getItem('of-age-19') === 'yes'; } catch (e) {}
  if (ok) return;
  var g = document.createElement('style');
  g.textContent = '#age-gate{position:fixed;inset:0;z-index:10001;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(13,33,27,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-family:"Hanken Grotesk",system-ui,sans-serif}' +
    '#age-gate .ag{width:100%;max-width:440px;background:#fff;border-radius:16px;padding:36px 32px 28px;text-align:center;box-shadow:0 24px 64px rgba(0,0,0,.3)}' +
    '#age-gate .ag-badge{display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:50%;background:#B3261E;color:#fff;font-weight:700;font-size:20px;margin-bottom:18px}' +
    '#age-gate h2{margin:0 0 10px;font-size:24px;font-weight:500;color:#0D211B;letter-spacing:-.01em}' +
    '#age-gate p{margin:0 0 24px;font-size:14.5px;line-height:1.55;color:#4A524E}' +
    '#age-gate .ag-row{display:flex;gap:10px;flex-direction:column}' +
    '#age-gate button,#age-gate a{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;padding:13px 16px;border-radius:8px;font-size:15px;font-weight:600;text-align:center}' +
    '#age-gate .ag-yes{background:#0D211B;color:#fff}#age-gate .ag-no{border:1px solid #D9D4C7;color:#0D211B}' +
    '#age-gate small{display:block;margin-top:18px;font-size:12px;color:#7A7F7B}';
  document.head.appendChild(g);
  var gate = document.createElement('div');
  gate.id = 'age-gate'; gate.setAttribute('role', 'dialog'); gate.setAttribute('aria-modal', 'true'); gate.setAttribute('aria-labelledby', 'ag-t');
  gate.innerHTML = '<div class="ag"><div class="ag-badge">19+</div><h2 id="ag-t">Are you 19 or older?</h2>' +
    '<p>This site shows cannabis products and is intended only for adults of legal age in Saskatchewan and Manitoba.</p>' +
    '<div class="ag-row"><button type="button" class="ag-yes">Yes, I\'m 19 or older</button><a class="ag-no" href="https://www.google.com">No, take me back</a></div>' +
    '<small>Demo project · sample data only</small></div>';
  document.body.appendChild(gate);
  document.documentElement.style.overflow = 'hidden';
  gate.querySelector('.ag-yes').focus();
  gate.querySelector('.ag-yes').addEventListener('click', function () {
    try { localStorage.setItem('of-age-19', 'yes'); } catch (e) {}
    gate.remove(); document.documentElement.style.overflow = '';
  });
})();
