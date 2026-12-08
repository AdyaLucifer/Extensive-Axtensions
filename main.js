Game.registerMod('extensive-axtensions', {
  init: function () {
    var cdn = 'https://jsdelivr.net' + '/gh/AdyaLucifer/Extensive-Axtensions@main/';
    var base = this.dir ? this.dir + '/' : cdn;
    var spriteUrl = base + 'assets/Void_Wrinkler.png';

    var targets = ['wrinkler.png', 'shinyWrinkler.png', 'winterWrinkler.png'];
    for (var i = 0; i < targets.length; i++) {
      if (Game.Loader.assetsLoaded.indexOf(targets[i]) === -1) {
        Game.Loader.Load([targets[i]]);
      }
      Game.Loader.Replace(targets[i], spriteUrl);
    }

    Game.Notify('Extensive Axtensions Loaded!', 'Void Wrinkler sprite active (including Christmas).', [19, 8], 4);
  }
});
