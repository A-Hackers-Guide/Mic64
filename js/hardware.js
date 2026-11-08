// Hardware fingerprint + synthetic benchmark.
(function () {
  const HW = window.Mic64HW = {
    report: null,

    async detect() {
      const nav = navigator;
      const cores = nav.hardwareConcurrency || 2;
      const mem = nav.deviceMemory || 0; // GB, may be undefined
      const ua = nav.userAgent;

      // WebGL capability
      const webgl = this._webgl();
      // Simple synthetic bench
      const bench = this._bench();

      const report = {
        cores,
        mem,
        ua,
        webgl: webgl.supported,
        webglRenderer: webgl.renderer,
        maxTex: webgl.maxTex,
        bench, // operations per 16ms budget — higher = faster
      };
      this.report = report;
      return report;
    },

    _webgl() {
      try {
        const c = document.createElement('canvas');
        const gl = c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl');
        if (!gl) return { supported: false, renderer: 'n/a', maxTex: 0 };
        let renderer = 'unknown';
        try {
          const dbg = gl.getExtension('WEBGL_debug_renderer_info');
          if (dbg) renderer = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || renderer;
        } catch (e) {}
        return {
          supported: true,
          renderer,
          maxTex: gl.getParameter(gl.MAX_TEXTURE_SIZE) || 0,
        };
      } catch (e) {
        return { supported: false, renderer: 'n/a', maxTex: 0 };
      }
    },

    _bench() {
      // Count math ops that fit in a ~20ms budget.
      const start = performance.now();
      let ops = 0;
      let x = 1.0001;
      const deadline = start + 20;
      while (performance.now() < deadline) {
        x = Math.sqrt(x * 1.0001 + 1.000001);
        x = Math.sin(x) + Math.cos(x);
        ops += 2;
      }
      // Scale to units of ~1
      return Math.round(ops / 1000); // e.g. 400..2000
    },

    // Per-console requirements; numbers are internal to Mic64's homage.
    // Returns verdict for ui/apps/emu layers.
    verdict(consoleId) {
      const r = this.report || { cores: 2, mem: 0, webgl: false, bench: 0 };
      // Base floor for all consoles
      const baseline = r.cores >= 2 && r.bench >= 50;
      const req = this._req(consoleId);
      const uiOk = baseline && r.bench >= req.ui;
      const appsOk = uiOk && r.bench >= req.apps && r.webgl;
      const emuOk = appsOk && r.bench >= req.emu && r.cores >= req.cores;
      return {
        ui: uiOk ? 'good' : 'bad',
        apps: appsOk ? 'good' : (uiOk ? 'ok' : 'bad'),
        emu: emuOk ? 'good' : (appsOk ? 'ok' : 'bad'),
      };
    },

    _req(id) {
      // In relative Mic64 bench units.
      switch (id) {
        case 'xbox-og': return { ui: 60, apps: 140, emu: 450, cores: 2 };
        case 'xbox-360': return { ui: 80, apps: 220, emu: 700, cores: 4 };
        case 'xbox-360-s': return { ui: 85, apps: 220, emu: 700, cores: 4 };
        case 'xbox-one': return { ui: 120, apps: 320, emu: 1100, cores: 4 };
        case 'xbox-one-s': return { ui: 130, apps: 340, emu: 1200, cores: 4 };
        case 'xbox-series-s': return { ui: 180, apps: 460, emu: 1500, cores: 6 };
        case 'xbox-series-x': return { ui: 220, apps: 540, emu: 1900, cores: 8 };
      }
      return { ui: 60, apps: 150, emu: 500, cores: 2 };
    }
  };
})();
