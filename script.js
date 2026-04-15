import { Game } from "./Game.js";

const canvas = document.getElementsByTagName('canvas')[0];

canvas.width = innerWidth;
canvas.height = innerHeight;
canvas.style.backgroundColor = 'red';

const ctx = canvas.getContext('2d');

const fps = 30;
const game = new Game().build(ctx);

game.start();



(async () => {
    while (game.running) {
        game.update();

        await seconds(1000 / fps);
    }
})();


function seconds(s) {
    return new Promise(resolve => setTimeout(resolve, s * 1000));
}
