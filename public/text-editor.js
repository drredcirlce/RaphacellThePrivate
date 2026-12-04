// Live Text In-Place Editor is permanently disabled and removed upon user request.
(function() {
  function cleanup() {
    const ids = [
      'live-text-editor-container',
      'edit-mode-toggle-btn',
      'edit-mode-indicator-bar',
      'text-section-drawer',
      'text-editor-toast',
      'live-text-editor-styles'
    ];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
    document.body.classList.remove('text-editing-active');
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', cleanup);
  } else {
    cleanup();
  }
})();
