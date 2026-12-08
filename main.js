Game.registerMod('extensive-axtensions', {
  init: function () {
    var url = ['https:/', 'raw.' + 'githubusercontent.com', 'AdyaLucifer', 'Extensive-Axtensions', 'main', 'assets', 'Void_Wrinkler.png'].join('/');

    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      var names = ['wrinkler.png', 'shinyWrinkler.png', 'winterWrinkler.png'];
      for (var i = 0; i < names.length; i++) {
        Game.Loader.assets[names[i]] = img;
        Game.Loader.assetsLoaded[names[i]] = 1;
      }
      Game.Notify('Void Wrinkler Rendered!', 'Image loaded and bound to canvas.', [19, 8], 4);
    };
    img.src = url;
  }
});
