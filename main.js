Game.registerMod('extensive-axtensions', {
  init: function () {
    var domain = ['https:/', 'raw.' + 'githubusercontent.com', 'AdyaLucifer', 'Extensive-Axtensions', 'main', 'assets', 'Void_Wrinkler.png'].join('/');

    Game.Loader.Replace('wrinkler.png', domain);
    Game.Loader.Replace('shinyWrinkler.png', domain);
    Pic('winterWrinkler.png');
    Game.Loader.Replace('winterWrinkler.png', domain);

    Game.Notify('Extensive Axtensions Loaded!', 'Void Wrinkler sprite active.', [19, 8], 4);
  }
});
