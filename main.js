Game.registerMod('extensive-axtensions', {
  init: function () {
    var img = 'https://github.com/AdyaLucifer/Extensive-Axtensions/blob/main/assets/Void_Wrinkler.png'; ?raw=true

    Game.Loader.Replace('wrinkler.png', img);
    Game.Loader.Replace('shinyWrinkler.png', img);
    Game.Loader.Replace('winterWrinkler.png', img);

    Game.Notify('Extensive Axtensions Loaded!', 'Void Wrinkler sprite active.', [19, 8], 4);
  }
});
