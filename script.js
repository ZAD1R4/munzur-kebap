
document.addEventListener('DOMContentLoaded', function () {
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.menu-panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.removeAttribute('data-active'); });
      panels.forEach(function (p) { p.setAttribute('hidden', ''); });
      tab.setAttribute('data-active', '');
      document.getElementById(tab.dataset.target).removeAttribute('hidden');
    });
  });
});
