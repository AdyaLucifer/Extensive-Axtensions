Game.registerMod('extensive-axtensions', {
  init: function () {
    var cdn = 'https://' + 'cdn.' + 'jsdelivr.net/gh/AdyaLucifer/Extensive-Axtensions@main/';
    var base = this.dir ? this.dir + '/' : cdn;
    var spriteUrl = base + 'assets/Void_Wrinkler.png?v=6';

    var targets = ['wrinkler.png', 'shinyWrinkler.png', 'winterWrinkler.png'];
    for (var i = 0; i < targets.length; i++) {
      var name = targets[i];
      if (!Game.Loader.assets[name]) {
        Game.Loader.Load([name]);
      }
      Game.Loader.Replace(name, spriteUrl);
    }

    Game.Notify('Extensive Axtensions v6!', 'Void Wrinkler loaded!', [19, 8], 5);
  }
});
