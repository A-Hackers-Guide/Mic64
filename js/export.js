// Export a single console as a standalone, self-contained HTML file.
// Each consoles/<id>.html is already self-contained (inline CSS + JS).
// Export simply fetches it and offers it as a download, with a cache-buster.
(function () {
  window.Mic64Export = {
    async single(id) {
      const url = `consoles/${id}.html`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error('Could not fetch ' + url);
      let html = await res.text();
      // Add tiny export banner meta so the exported file knows it was exported.
      html = html.replace(
        '<head>',
        `<head>\n<meta name="mic64-exported" content="${id}|${new Date().toISOString()}">`
      );
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const dlUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = dlUrl;
      a.download = `Mic64-${id}.html`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(dlUrl);
        a.remove();
      }, 1000);
      return true;
    }
  };
})();
