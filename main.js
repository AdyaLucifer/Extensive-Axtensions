Game.registerMod('extensive-axtensions', {
  init: function () {
    var base = this.dir ? this.dir + '/' : ('https://' + 'cdn.jsdelivr.net/gh/AdyaLucifer/Extensive-Axtensions@main/');
    var img = base + 'assets/Void_Wrinkler.png';

    Game.Loader.Replace('wrinkler.png', img);
    Game.Loader.Replace('shinyWrinkler.png', img);
    Game.Loader.Replace('winterWrinkler.png', img);

    Game.Notify('Void Wrinkler Active!', 'Loaded purple wrinkler sprite.', [19, 8], 4);
  }
});
