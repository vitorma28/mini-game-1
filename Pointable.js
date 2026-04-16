export class Pointable {
    #x = 0;
    #y = 0;

    constructor(x, y) {
        this.#x = x;
        this.#y = y;
    }

    get x() {
        return this.#x;
    }

    set x(value) {
        if (typeof value != 'number') return;

        this.#x = x;
    }

    get y() {
        return this.#y;
    }

    set y(value) {
        if (typeof value != 'number') return;

        this.#y = y;
    }
}