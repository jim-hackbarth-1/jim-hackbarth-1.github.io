
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class MindBlank {

    static get name() { return "mind-blank"; }
    static get title() { return "Mind Blank"; }
    static get level() { return 8; }
    static get school() { return "abjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Touch"; }
    static get components() { return "V, S"; }
    static get duration() { return "24 hours"; }
    static get html() { return DnD5ESource.getSpellHtml(MindBlank, MindBlank.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(MindBlank, MindBlank.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = MindBlank.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            Until the spell ends, one willing creature you touch is immune to psychic damage, any effect that would sense its emotions or read its thoughts, divination spells, and the charmed condition. The spell even foils wish spells and spells or effects of similar power used to affect the target's mind or to gain information about the target.
        </p>
    `;

}
