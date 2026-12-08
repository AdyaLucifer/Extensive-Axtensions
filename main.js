Game.registerMod("extensive axtensions", {
  init: function() {
    Game.Notify('Mod loaded', 'Extensive Axtensions is active', [16,5]);
    Game.Loader.Replace('wrinkler.png', 'https://raw.githubusercontent.com/AdyaLucifer/Extensive-Axtensions/refs/heads/main/assets/Void_Wrinkler.png');

    // gameplay code goes here
  }
});
