Game.registerMod('extensive-axtensions', {
  init: function () {
    var cdn = 'https://' + 'cdn.' + 'jsdelivr.net/gh/AdyaLucifer/Extensive-Axtensions@main/';
    var base = this.dir ? this.dir + '/' : cdn;
    var spriteUrl = base + 'assets/Void_Wrinkler.png?v=5';

    // Directly set .src on existing/created Pic entries
    var targets = ['wrinkler.png', 'shinyWrinkler.png', 'winterWrinkler.png', 'christmasWrinkler.png'];
    for (var i = 0; i < targets.length; i++) {
      var img = Pic(targets[i]);
      img.src = spriteUrl;
    }

    var testImg = new Image();
    testImg.onload = function () {
      Game.Notify('Purple Wrinkler Loaded!', testImg.naturalWidth + 'x' + testImg.naturalHeight + 'px', [19, 8], 6);
    };
    testImg.onerror = function () {
      Game.Notify('URL 404 / Failed!', spriteUrl, [19, 8], 8);
    };
    testImg.src = spriteUrl;
  }
});
