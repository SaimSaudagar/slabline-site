// Partner referral links: slabline.glintvex.com/any-page?ref=CODE
// Remembers the code for this visitor and adds it to every "Start free" (sign-up) link,
// so the platform's "Who sent you?" field arrives filled in.
(function(){
  var KEY = "slabline_ref";
  var code = "";
  try {
    var q = new URLSearchParams(location.search).get("ref");
    if (q) {
      code = q.replace(/[^\w.@-]/g, "").slice(0, 60);
      if (code) localStorage.setItem(KEY, code);
    }
    if (!code) code = localStorage.getItem(KEY) || "";
  } catch (e) {}
  if (!code) return;
  var signup = ((window.SLABLINE_CONFIG || {}).signup) || "https://slabline-platform.glintvex.com/signup";
  function tag(){
    document.querySelectorAll('a[data-signup], a[href^="' + signup + '"]').forEach(function(a){
      try {
        var u = new URL(a.href, location.href);
        u.searchParams.set("ref", code);
        a.href = u.toString();
      } catch (e) {}
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tag); else tag();
  setTimeout(tag, 400); // after pages that set link targets from config
})();
