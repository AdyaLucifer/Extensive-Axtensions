Game.registerMod('extensive-axtensions', {
  init: function () {
    var cdn = 'https://jsdelivr.net' + '/gh/AdyaLucifer/Extensive-Axtensions@main/';
    var base = this.dir ? this.dir + '/' : cdn;
    var spriteUrl = base + 'assets/Void_Wrinkler.png';

    Game.Loader.Replace('wrinkler.png', spriteUrl);
    Game.Loader.Replace('shinyWrinkler.png', spriteUrl);

    Game.Notify('Extensive Axtensions Loaded!', 'Void Wrinkler sprite test active.', [19, 8], 4);
  }
});

