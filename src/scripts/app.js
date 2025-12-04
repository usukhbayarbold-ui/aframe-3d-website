const scene = document.querySelector('a-scene');

document.addEventListener('DOMContentLoaded', () => {
    // Initialize the scene or any other setup
    console.log('3D website is ready!');

    // Example of adding an event listener
    scene.addEventListener('click', () => {
        console.log('Scene clicked!');
    });
    
    const boat = document.getElementById('boat');
    const fisherman = document.getElementById('fisherman');
    
    // Gentle boat rocking animation
    boat.setAttribute('animation', {
        property: 'position',
        from: '0 0.5 -3',
        to: '0 0.7 -3',
        dur: 3000,
        dir: 'alternate',
        loop: true
    });
    
    // Fisherman slight sway
    fisherman.setAttribute('animation', {
        property: 'rotation',
        from: '0 0 0',
        to: '0 0 2',
        dur: 4000,
        dir: 'alternate',
        loop: true
    });
});