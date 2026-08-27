Page({
  data: {
    liked: false,
    bgHearts: [],
    items: [],
    offsetX: 0,
    flash: false,
    dislikeHidden: false,
    runawayShow: false,
    runawayText: ''
  },

  onLoad: function () {
    // 背景漂浮小爱心
    var chars = ['💗', '💕', '❤️', '💖', '🩷'];
    var bg = [];
    for (var i = 0; i < 12; i++) {
      bg.push({
        char: chars[i % chars.length],
        left: Math.floor(Math.random() * 92),
        size: Math.round(26 + Math.random() * 42),
        dur: (9 + Math.random() * 8).toFixed(1),
        delay: (-Math.random() * 12).toFixed(1)
      });
    }

    // 满屏网格：同样大小均匀排布
    var win = this.getWin();
    var cols = 4, rows = 4;
    var cellW = win.windowWidth / cols;
    var cellH = win.windowHeight / rows;
    var imgH = cellH * 0.9;
    var imgW = imgH * (600 / 1305); // 压缩图宽高比
    var items = [];
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        items.push({
          left: Math.round(c * cellW + cellW / 2 - imgW / 2),
          top: Math.round(r * cellH + cellH / 2 - imgH / 2),
          w: Math.round(imgW),
          h: Math.round(imgH),
          dur: (1.1 + Math.random() * 0.9).toFixed(2),
          delay: (Math.random() * 0.8).toFixed(2)
        });
      }
    }

    this.setData({ bgHearts: bg, items: items });
  },

  getWin: function () {
    return wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
  },

  onLike: function () {
    this.setData({ liked: true });
  },

  onDislike: function () {
    var win = this.getWin();
    var stepX = Math.max(120, Math.round(win.windowWidth * 0.12));
    var offsetX = this.data.offsetX + stepX;

    // 闪一下提示点击（尺寸保持不变）
    var that = this;
    this.setData({ flash: false });
    setTimeout(function () { that.setData({ flash: true }); }, 20);
    setTimeout(function () { that.setData({ flash: false }); }, 360);

    if (offsetX > win.windowWidth) {
      this.setData({
        dislikeHidden: true,
        offsetX: offsetX,
        runawayShow: true,
        runawayText: '💨 它被推出屏幕啦！好吧，你只能选「喜欢」啦 😝'
      });
      return;
    }

    this.setData({
      offsetX: offsetX,
      runawayShow: true,
      runawayText: '➡️ 被推远 ' + stepX + 'px，离屏幕边缘越来越近啦～'
    });
  }
});
