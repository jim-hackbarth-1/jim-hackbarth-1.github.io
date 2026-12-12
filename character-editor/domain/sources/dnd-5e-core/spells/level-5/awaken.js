
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Awaken {

    static get name() { return "awaken"; }
    static get title() { return "Awaken"; }
    static get level() { return 5; }
    static get school() { return "transmutation"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "druid"]; }
    static get castingTime() { return "8 hours"; }
    static get range() { return "Touch"; }
    static get components() { return "V, S, M (an agate worth at least 1,000 gp, which the spell consumes)"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(Awaken, Awaken.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(Awaken, Awaken.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Awaken.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            After spending the casting time tracing magical pathways within a precious gemstone, you touch a huge or smaller beast or plant. The target must have either no Intelligence score or an Intelligence of 3 or less.
        </p>
        <p>
            The target gains an Intelligence of 10. The target also gains the ability to speak one language you know. If the target is a plant, it gains the ability to move its limbs, roots, vines, creepers, and so forth, and it gains senses similar to a human’s. Your DM chooses statistics appropriate for the awakened plant, such as the statistics for the awakened shrub or the awakened tree.
        </p>
        <p>
            The awakened beast or plant is charmed by you for 30 days or until you and your companions do anything harmful to it. When the charmed condition ends, the awakened creature chooses whether to remain friendly to you, based on how you treated it while it was charmed.
        </p>
    `;

}
