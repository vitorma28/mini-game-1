export class GameBuilder {
    #ctx;
    #running = true;

    build(ctx) {
        this.#ctx = ctx;

        return this;
    }

    get ctx() {
        return this.#ctx;
    }

    get running() {
        return this.#running;
    }

    set running(newValue) {
        if (typeof newValue != 'boolean') return;

        this.#running = newValue;
    }
}
