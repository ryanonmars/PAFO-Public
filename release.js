(() => {
  // Change these values together after checking the published Windows asset.
  const release = {
    version: '0.4.60',
    build: 470,
    bytes: 166196368
  };
  const base = 'https://github.com/ryanonmars/PAFO-Public/releases';
  const tag = `v${release.version}-alpha.${release.build}`;
  const asset = `${base}/download/${tag}/`;
  const zip = `${asset}PAFO-Windows-x64-${release.version}.zip`;
  const size = (release.bytes / 1000000).toFixed(2);
  document.querySelectorAll('[data-zip]').forEach(link => { link.href = zip; });
  document.getElementById('version').textContent =
    `Windows x64 · Alpha ${release.version} (${release.build}) · ${size} MB`;
  document.getElementById('release').href = asset + 'Release-Notes.txt';
  const checksum = document.getElementById('checksum');
  checksum.href = asset + 'SHA256SUMS.txt';
  checksum.hidden = false;
})();
