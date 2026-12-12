
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Mislead {

    static get name() { return "mislead"; }
    static get title() { return "Mislead"; }
    static get level() { return 5; }
    static get school() { return "illusion"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Self"; }
    static get components() { return "S"; }
    static get duration() { return "Concentration, up to 1 hour"; }
    static get html() { return DnD5ESource.getSpellHtml(Mislead, Mislead.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(Mislead, Mislead.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Mislead.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You become invisible at the same time that an illusory double of you appears where you are standing. The double lasts for the duration, but the invisibility ends if you attack or cast a spell.
        </p>
        <p>
            You can use your action to move your illusory double up to twice your speed and make it gesture, speak, and behave in whatever way you choose.
        </p>
        <p>
            You can see through its eyes and hear through its ears as if you were located where it is. On each of your turns as a bonus action, you can switch from using its senses to using your own, or back again. While you are using its senses, you are blinded and deafened in regard to your own surroundings.
        </p>
    `;

}
