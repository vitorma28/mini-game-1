import { Pointable } from "./Pointable";


export class Figure extends Pointable {
    #width = 0;
    #height = 0;

    constructor(x, y, width, height) {
        this.x = x;
        this.y = y;
        this.#width = width;
        this.#height = height;
    }

    get height() {
        return this.#height;
    }

    set height(value) {
        if (typeof value != 'number') return;

        this.#height = value;
    }

    get width() {
        return this.#width;
    }

    set width(value) {
        if (typeof value != 'number') return;
        
        this.#width = value;
    }
}