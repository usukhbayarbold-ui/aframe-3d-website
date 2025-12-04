const Rotate = {
  schema: {
    speed: { type: 'number', default: 1 }
  },

  init: function () {
    this.rotation = { x: 0, y: 0, z: 0 };
  },

  tick: function (time, timeDelta) {
    const data = this.data;
    this.rotation.y += data.speed * timeDelta / 1000;
    this.el.setAttribute('rotation', this.rotation);
  }
};

AFRAME.registerComponent('rotate', Rotate);