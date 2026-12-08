Game.registerMod('extensive-axtensions', {
  init: function () {
    var cdn = 'https://' + 'cdn.' + 'jsdelivr.net/gh/AdyaLucifer/Extensive-Axtensions@main/';
    var base = this.dir ? this.dir + '/' : cdn;
    var spriteUrl = base + 'assets/Void_Wrinkler.png?v=3';

    var targets = ['wrinkler.png', 'shinyWrinkler.png', 'winterWrinkler.png'];
    for (var i = 0; i < targets.length; i++) {
      Pic(targets[i]);
      Game.Loader.Replace(targets[i], spriteUrl);
    }

    Game.Notify('Extensive Axtensions v3!', 'Loaded: ' + spriteUrl, [19, 8], 5);
  }
});
