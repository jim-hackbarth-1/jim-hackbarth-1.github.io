
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Glibness {

    static get name() { return "glibness"; }
    static get title() { return "Glibness"; }
    static get level() { return 8; }
    static get school() { return "transmutation"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "warlock"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Self"; }
    static get components() { return "V"; }
    static get duration() { return "1 hour"; }
    static get html() { return DnD5ESource.getSpellHtml(Glibness, Glibness.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(Glibness, Glibness.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Glibness.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            Until the spell ends, when you make a Charisma check, you can replace the number you roll with a 15. Additionally, no matter what you say, magic that would determine if you are telling the truth indicates that you are being truthful.
        </p>
    `;

}
