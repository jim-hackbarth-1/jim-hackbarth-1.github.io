
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Regenerate {

    static get name() { return "regenerate"; }
    static get title() { return "Regenerate"; }
    static get level() { return 7; }
    static get school() { return "transmutation"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "cleric", "druid"]; }
    static get castingTime() { return "1 minute"; }
    static get range() { return "Touch"; }
    static get components() { return "V, S, M (a prayer wheel and holy water)"; }
    static get duration() { return "1 hour"; }
    static get html() { return DnD5ESource.getSpellHtml(Regenerate, Regenerate.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(Regenerate, Regenerate.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Regenerate.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You touch a creature and stimulate its natural healing ability. The target regains 4d8 + 15 hit points. For the duration of the spell, the target regains 1 hit point at the start of each of its turns (10 hit points each minute).
        </p>
        <p>
            The target’s severed body members (fingers, legs, tails, and so on), if any, are restored after 2 minutes. If you have the severed part and hold it to the stump, the spell instantaneously causes the limb to knit to the stump.
        </p>
    `;

}
