
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Maze {

    static get name() { return "maze"; }
    static get title() { return "Maze"; }
    static get level() { return 8; }
    static get school() { return "conjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "60 feet"; }
    static get components() { return "V, S"; }
    static get duration() { return "Concentration, up to 10 minutes"; }
    static get html() { return DnD5ESource.getSpellHtml(Maze, Maze.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(Maze, Maze.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Maze.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You banish a creature that you can see within range into a labyrinthine demiplane. The target remains there for the duration or until it escapes the maze.
        </p>
        <p>
            The target can use its action to attempt to escape. When it does so, it makes a DC 20 Intelligence check. If it succeeds, it escapes, and the spell ends (a minotaur or goristro demon automatically succeeds).
        </p>
        <p>
            When the spell ends, the target reappears in the space it left or, if that space is occupied, in the nearest unoccupied space.
        </p>
    `;

}
