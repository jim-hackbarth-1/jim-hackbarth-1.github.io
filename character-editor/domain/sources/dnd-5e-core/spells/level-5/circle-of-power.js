
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class CircleOfPower {

    static get name() { return "circle-of-power"; }
    static get title() { return "Circle of Power"; }
    static get level() { return 5; }
    static get school() { return "abjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["paladin"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Self (30-foot radius)"; }
    static get components() { return "V"; }
    static get duration() { return "Concentration, up to 10 minutes"; }
    static get html() { return DnD5ESource.getSpellHtml(CircleOfPower, CircleOfPower.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(CircleOfPower, CircleOfPower.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = CircleOfPower.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            Divine energy radiates from you, distorting and diffusing magical energy within 30 feet of you. Until the spell ends, the sphere moves with you, centered on you. For the duration, each friendly creature in the area (including you) has advantage on saving throws against spells and other magical effects.
        </p>
        <p>
            Additionally, when an affected creature succeeds on a saving throw made against a spell or magical effect that allows it to make a saving throw to take only half damage, it instead takes no damage if it succeeds on the saving throws.
        </p>
    `;

}
