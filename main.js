Game.registerMod('extensive-axtensions', {
  init: function () {
    var sprite = this.dir + '/assets/Void_Wrinkler.png';
    Game.Loader.Replace('wrinkler.png', sprite);
    Game.Loader.Replace('shinyWrinkler.png', sprite);
    Game.Loader.Replace('winterWrinkler.png', sprite);
    Game.Notify('Void Wrinkler Loaded!', sprite, [19, 8], 5);
  }
});
