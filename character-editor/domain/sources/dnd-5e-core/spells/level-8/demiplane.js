
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Demiplane {

    static get name() { return "demiplane"; }
    static get title() { return "Demiplane"; }
    static get level() { return 8; }
    static get school() { return "conjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["warlock", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "60 feet"; }
    static get components() { return "S"; }
    static get duration() { return "1 hour"; }
    static get html() { return DnD5ESource.getSpellHtml(Demiplane, Demiplane.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(Demiplane, Demiplane.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Demiplane.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You create a shadowy door on a flat solid surface that you can see within range. The door is large enough to allow Medium creatures to pass through unhindered. When opened, the door leads to a demiplane that appears to be an empty room 30 feet in each dimension, made of wood or stone. When the spell ends, the door disappears, and any creatures or objects inside the demiplane remain trapped there, as the door also disappears from the other side.
        </p>
        <p>
            Each time you cast this spell, you can create a new demiplane, or have the shadowy door connect to a demiplane you created with a previous casting of this spell. Additionally, if you know the nature and contents of a demiplane created by a casting of this spell by another creature, you can have the shadowy door connect to its demiplane instead.
        </p>
    `;

}
