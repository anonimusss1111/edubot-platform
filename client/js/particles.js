function btmGo(page, btnId) {
      document.querySelectorAll('.btm-btn').forEach(function (b) { b.classList.remove('on'); });
      var el = document.getElementById(btnId);
      if (el) el.classList.add('on');
      showPage(page, null);
    }