Game.registerMod("extensive axtensions", {
  init: function() {
    Game.Notify('Mod loaded', 'Extensive Axtensions is active right now!', [16,5]);

    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function() {
      Game.Loader.assets['wrinkler.png'] = img;
    };
    img.onerror = function() {
      Game.Notify('Image failed', 'Could not load wrinkler sprite', [10,6]);
    };
    img.src = 'https://raw.githubusercontent.com/AdyaLucifer/Extensive-Axtensions/refs/heads/main/assets/Void_Wrinkler_2.png';

    // gameplay code goes here
  }
});
