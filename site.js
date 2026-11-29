// Le bouton pointe toujours vers l'installateur de la dernière version publiée sur GitHub.
// Sans réseau ou si l'API refuse, il garde le lien vers la page « dernière version ».
const REPO = 'linor240/lycosium';

(async () => {
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) return;
    const rel = await r.json();
    const exe = (rel.assets || []).find((a) => /_x64-setup\.exe$/i.test(a.name));
    const v = String(rel.tag_name || '').replace(/^v/, '');
    if (v) document.querySelectorAll('.ver').forEach((e) => (e.textContent = 'v' + v + ' · '));
    if (exe) {
      document.getElementById('dl').href = exe.browser_download_url;
      const mo = (exe.size / 1048576).toFixed(1).replace('.', ',');
      document.getElementById('dl-meta').textContent = `v${v} · ${mo} Mo · Windows 10 / 11`;
    }
  } catch {}
})();
