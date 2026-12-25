// Only active inside the Android app (Capacitor). In a browser this file does nothing.
// It makes printing, saving PDFs/Excel files and opening download links work inside the app's WebView.
(function () {
  var C = window.Capacitor;
  if (!(C && C.isNativePlatform && C.isNativePlatform() && C.registerPlugin)) return;
  var P = C.registerPlugin('SKNative');

  // Print / Save as PDF: opens the Android print window (choose "Save as PDF")
  window.print = function () {
    var st = document.getElementById('printPage');
    P.print({ landscape: !!(st && /landscape/.test(st.textContent)) }).catch(function (e) { alert('Could not open the print window. ' + (e && e.message ? e.message : '')); });
  };

  // Files made inside the app (Excel/CSV, PDF, receipts) are saved to the phone's Downloads folder
  var origClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    var a = this;
    if (a.hasAttribute('download') && a.href && a.href.indexOf('blob:') === 0) {
      var name = a.getAttribute('download') || 'file';
      fetch(a.href).then(function (r) { return r.blob(); }).then(function (b) {
        var fr = new FileReader();
        fr.onload = function () {
          P.saveFile({ name: name, mime: b.type || 'application/octet-stream', data: String(fr.result).split(',')[1] })
            .then(function () { alert('Saved in your Downloads folder: ' + name); })
            .catch(function (e) { alert('The file could not be saved. ' + (e && e.message ? e.message : '')); });
        };
        fr.readAsDataURL(b);
      });
      return;
    }
    return origClick.apply(a, arguments);
  };

  // Links to files on the internet (for example the free sample PDF) open in the phone's browser
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[download]') : null;
    if (a && a.href && a.href.indexOf('blob:') !== 0) a.removeAttribute('download');
  }, true);
})();
