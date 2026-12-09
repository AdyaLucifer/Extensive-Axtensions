Game.registerMod("extensive axtensions", {
  init: function() {
    Game.Notify('Mod loaded', 'Extensive Axtensions is active right now!', [16,5]);

    var base = 'https://raw.githubusercontent.com/AdyaLucifer/Extensive-Axtensions/refs/heads/main/assets/';

    function swap(original, mine) {
      var img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = function() {
        Game.Loader.assets[original] = img;
        if (Game.Loader.assetsLoaded.indexOf(original) == -1) {
          Game.Loader.assetsLoaded.push(original);
        }
      };
      img.onerror = function() {
        Game.Notify('Image failed', 'Could not load ' + mine, [10,6]);
      };
      img.src = base + mine;
    }

    swap('wrinkler.png', 'Void_Wrinkler_2.png');
    swap('wrinklerBits.png', 'VoidWrinklerBits.png');

    // gameplay code goes here
  }
});
