Game.registerMod('extensive-axtensions', {
  init: function () {
    var img = 'githubusercontent.com/AdyaLucifer/Extensive-Axtensions/main/assets/Void_Wrinkler.png';';

    Game.Loader.Replace('wrinkler.png', img);
    Game.Loader.Replace('shinyWrinkler.png', img);
    Pic('winterWrinkler.png');
    Game.Loader.Replace('winterWrinkler.png', img);

    Game.Notify('Extensive Axtensions Loaded!', 'Void Wrinkler sprite active.', [19, 8], 4);
  }
});
