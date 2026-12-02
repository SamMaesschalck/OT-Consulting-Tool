/* Copyright (c) 2026 SolutionsPT. All rights reserved. Proprietary and confidential; licensed use only. */
/* selftest-risk-assessment.js - run the packaged risk assessment tool with
 * --self-test to check it end to end.
 *
 *   "OT Cyber Risk Assessment Tool.exe" --self-test --out=C:\path\result.txt
 *
 * main.js loads it for the module whose module.json says
 * electron.selfTest "risk-assessment"; selftest-assessments.js is the
 * assessment tool's.
 *
 * Everything here is what is DIFFERENT about running inside Electron rather
 * than Edge: that the app starts from inside the package with its title,
 * logo, version and licence notice, that the demo project (carried inline in
 * the single-file build) loads and renders, that a Word and an Excel download
 * really reach disk, that localStorage and the file pickers exist, and that
 * the unsaved-work guard lets the window close instead of trapping it.
 * Only loaded when the flag is given; the normal app never requires it.
 */
"use strict";
const { app, BrowserWindow } = require("electron");
const fs = require("fs");
const MODULE = require("./module.json");

module.exports = function selfTest(win) {
  const lines = [];
  let failed = 0;
  const ok = (cond, name, detail) => {
    lines.push((cond ? "PASS " : "FAIL ") + name + (!cond && detail ? " - " + detail : ""));
    if (!cond) failed++;
  };
  const outArg = process.argv.find((a) => a.startsWith("--out="));
  const finish = (code) => {
    lines.push("", failed === 0 ? "ALL TESTS PASSED" : failed + " FAILED");
    const text = lines.join("\n");
    if (outArg) fs.writeFileSync(outArg.slice(6), text, "utf8");
    console.log(text);
    app.exit(code != null ? code : (failed ? 1 : 0));
  };
  const run = (js) => win.webContents.executeJavaScript(js, true);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // Downloads are saved to temp in self-test mode (see main.js); watch them land.
  const downloads = [];
  win.webContents.session.on("will-download", (e, item) => {
    const rec = { name: item.getFilename(), state: "pending", path: null, bytes: 0, zip: false };
    downloads.push(rec);
    item.once("done", (ev, state) => {
      rec.state = state; rec.path = item.getSavePath();
      try {
        rec.bytes = fs.statSync(rec.path).size;
        rec.zip = fs.readFileSync(rec.path).subarray(0, 2).toString("latin1") === "PK";   // .docx and .xlsx are zip files
      } catch (err) {}
    });
  });

  let preventUnloadFired = false;
  win.webContents.on("will-prevent-unload", () => { preventUnloadFired = true; });

  setTimeout(() => { ok(false, "self-test timed out"); finish(1); }, 240000);

  win.webContents.once("did-finish-load", async () => {
    try {
      // Wait for the app to start.
      let started = false;
      for (let i = 0; i < 100 && !started; i++) {
        started = await run("!!(window.App && App.Version && window.RiskTool && window.RiskExports && window.docx && window.ExcelJS)");
        if (!started) await sleep(100);
      }
      ok(started, "the app starts inside the package, with its Word and Excel libraries");
      if (!started) return finish(1);
      // The loading window: shown while starting, gone once the tool is up.
      if (global.otcatSplash.launcher) {
        // The portable exe: the launcher's OtcatSplash covers the whole start,
        // so the app opens none of its own and tells it when to close.
        for (let i = 0; i < 50 && !global.otcatSplash.readyFlag; i++) await sleep(100);
        ok(!global.otcatSplash.shown && BrowserWindow.getAllWindows().length === 1,
           "the launcher's loading window covers the start, so the app opens no second one");
        ok(!!global.otcatSplash.readyFlag && fs.existsSync(global.otcatSplash.readyFlag),
           "and the app tells it the tool is ready, so it closes", JSON.stringify(global.otcatSplash));
      } else {
        for (let i = 0; i < 50 && !global.otcatSplash.closed; i++) await sleep(100);
        ok(global.otcatSplash.shown, "a loading window shows while the app starts");
        ok(global.otcatSplash.closed && BrowserWindow.getAllWindows().length === 1,
           "and closes once the tool is ready, leaving only the tool's window",
           JSON.stringify(global.otcatSplash) + ", windows " + BrowserWindow.getAllWindows().length);
      }
      // --startup-only: stop as soon as the tool is up, for timing how long a
      // launch takes (build-portable-exe.ps1 -TimeStartup).
      if (process.argv.includes("--startup-only")) return finish();
      await run("window.confirm = function () { return true; }; window.alert = function () {}; 0");

      const shell = await run(`({
        title: document.title,
        product: App.Version.product,
        version: App.Version.number,
        label: App.Version.label,
        badge: (document.getElementById("stage-badge") || {}).textContent || "",
        legal: (document.querySelector(".sidebar-legal") || {}).textContent || "",
        logo: (document.querySelector(".brand-logo img") || {}).naturalWidth || 0,
        empty: !RiskTool.state.project.suc.name && RiskTool.state.project.zones.length === 0,
        pickers: typeof window.showSaveFilePicker === "function" && typeof window.showOpenFilePicker === "function",
        storage: (function () { try { localStorage.setItem("otcat:selftest", "1"); var v = localStorage.getItem("otcat:selftest"); localStorage.removeItem("otcat:selftest"); return v === "1"; } catch (e) { return false; } })()
      })`);
      ok(shell.empty, "it opens on an empty risk assessment");
      ok(shell.title === MODULE.product && shell.product === MODULE.product, "the window carries the app's title (" + shell.title + ")", shell.title + " / " + shell.product);
      ok(shell.logo > 0, "the header logo shows");
      ok(shell.version && shell.version === app.getVersion() && shell.badge.indexOf(shell.label) === 0,
         "the exe and the tool agree on the version, and the tool shows it (" + shell.label + ")",
         "exe " + app.getVersion() + ", tool " + shell.version + ", badge " + shell.badge);
      ok(/SolutionsPT/.test(shell.legal), "the copyright notice is in the sidebar", shell.legal);
      ok(shell.storage, "localStorage works, so autosave can");
      ok(shell.pickers, "the file pickers Save in place relies on are available");
      // A save to a folder Chromium guards is answered rather than left
      // hanging (main.js): fired here as Electron fires it.
      const guarded = {};
      const fire = (p, key) => win.webContents.session.emit("file-system-access-restricted", { preventDefault() {} },
        { path: p, isDirectory: false, webContents: win.webContents }, (a) => { guarded[key] = a; });
      fire("\\\\server\\share\\project.json", "network");
      fire("C:\\Users\\someone\\AppData\\Local\\project.json", "system");
      ok(guarded.network === "allow" && guarded.system === "tryAgain" && !!global.otcatRestricted,
         "a save to a guarded folder is answered: a network folder is allowed, a system folder asks again", JSON.stringify(guarded));

      // The licence notice, on the About page.
      const about = await run(`(function () {
        var item = document.querySelector('#sidebar .nav-item[data-stage="about"]');
        if (!item) return { found: false };
        item.click();
        var t = document.getElementById("main").textContent;
        return { found: true, licence: /Copyright and licence/.test(t) && /Proprietary and confidential/.test(t) && /SolutionsPT/.test(t),
                 version: t.indexOf(App.Version.product + " (zones & conduits) " + App.Version.label) !== -1 };
      })()`);
      ok(about.found && about.licence, "the About page carries the copyright and licence notice");
      ok(about.version, "and names the version");

      // The demo project, which the single-file build carries inline, loads
      // through the app's own load path and renders on every page.
      const demo = await run(`(function () {
        if (!window.SPT_TOUR_PROJECT) return { inline: false };
        var loaded = RiskTool.loadProjectText(JSON.stringify(window.SPT_TOUR_PROJECT));
        var p = RiskTool.state.project, threats = 0;
        p.zones.concat(p.conduits).forEach(function (o) { threats += o.threats.length; });
        // What the demo holds, counted from the demo the package carries.
        var src = window.SPT_TOUR_PROJECT, want = { name: src.suc.name, zones: src.zones.length, conduits: src.conduits.length, threats: 0, k: (src.consequences || []).length };
        src.zones.concat(src.conduits).forEach(function (o) { want.threats += (o.threats || []).length; });
        var pages = [];
        var n = document.querySelectorAll("#sidebar .nav-item").length;
        for (var i = 0; i < n; i++) {
          document.querySelectorAll("#sidebar .nav-item")[i].click();
          pages.push(document.getElementById("main").textContent.length);
        }
        // Step 5's By consequence tab: a card per consequence (by data-tab and data-consequence-id).
        var kCards = -1, risk = document.querySelector('#sidebar .nav-item[data-stage="risk"]');
        if (risk) {
          risk.click();
          var ktab = document.querySelector('#main .step-tabs [data-tab="consequence"]');
          if (ktab) { ktab.click(); kCards = document.querySelectorAll("#main [data-consequence-id]").length; }
        }
        var review = document.querySelector('#sidebar .nav-item[data-stage="review"]');   // Check and issue
        if (review) review.click();
        return { inline: true, want: want, loaded: loaded !== false, name: p.suc.name, zones: p.zones.length, conduits: p.conduits.length, threats: threats, kCards: kCards,
                 pages: pages, shows: document.getElementById("main").textContent.indexOf("Acme Petrochemicals") !== -1,
                 problems: RiskTool.exportProblems(p).length };
      })()`);
      ok(demo.inline, "the demo project is carried inside the package");
      const want = demo.want || {};
      ok(demo.loaded && !!want.name && demo.name === want.name && demo.zones === want.zones && demo.zones > 0 && demo.conduits === want.conduits && demo.threats === want.threats && demo.threats > 0,
         "it loads: " + want.zones + " zones, " + want.conduits + " conduits, " + want.threats + " threats", JSON.stringify(demo));
      ok(demo.pages && demo.pages.length >= 8 && demo.pages.every((n) => n > 150), "every page renders (" + (demo.pages || []).length + " pages)", JSON.stringify(demo.pages));
      ok(want.k > 0 && demo.kCards === want.k, "step 5's By consequence shows each of the demo's consequences (" + want.k + ")", JSON.stringify(demo.kCards));
      ok(demo.shows && demo.problems === 0, "the Check and issue page shows it, complete enough to export", JSON.stringify(demo));

      // Real downloads through the app's own export path, onto disk.
      await run(`(function () {
        RiskExports.downloadWord({}, function () {});
        RiskExports.downloadExcel(function () {});
        // The cyber security requirements specification, a Word file of its own (phase 6b).
        RiskExports.downloadWord({ spec: true }, function () {});
        return 0;
      })()`);
      for (let i = 0; i < 300 && !(downloads.filter((d) => d.state !== "pending").length >= 3); i++) await sleep(100);
      const xl = downloads.find((d) => /\.xlsx$/i.test(d.name));
      const wd = downloads.find((d) => /\.docx$/i.test(d.name) && !/requirements-specification/i.test(d.name));
      const sp = downloads.find((d) => /-cyber-security-requirements-specification\.docx$/i.test(d.name));
      ok(xl && xl.state === "completed" && xl.bytes > 8000 && xl.zip, "an Excel export downloads to disk", xl && JSON.stringify(xl));
      ok(wd && wd.state === "completed" && wd.bytes > 5000 && wd.zip, "a Word export downloads to disk", wd && JSON.stringify(wd));
      ok(sp && sp.state === "completed" && sp.bytes > 5000 && sp.zip, "and the requirements specification downloads to disk", sp && JSON.stringify(sp));
      downloads.forEach((d) => { try { if (d.path) fs.unlinkSync(d.path); } catch (err) {} });

      // Unsaved work, then close: the app's guard must fire, and the window
      // must still be able to close (Electron alone would trap it open).
      const dirty = await run(`(function () {
        RiskTool.state.project.suc.description += " (edited by the self-test)";
        RiskTool.touched();
        return RiskTool.isDirty() && RiskTool.projectHasContent(RiskTool.state.project);
      })()`);
      ok(dirty, "editing marks the project as unsaved");
      let closed = false;
      win.once("closed", () => { closed = true; });
      win.close();
      for (let i = 0; i < 50 && !closed; i++) await sleep(100);
      ok(preventUnloadFired, "closing with unsaved work triggers the app's warning");
      ok(closed, "and the window can still close once that is answered");
      finish();
    } catch (e) {
      ok(false, "self-test threw: " + (e && e.message));
      finish(1);
    }
  });
};
