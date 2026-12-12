
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RarysTelepathicBond {

    static get name() { return "rarys-telepathic-bond"; }
    static get title() { return "Rary's Telepathic Bond"; }
    static get level() { return 5; }
    static get school() { return "divination"; }
    static get isRitual() { return true; }
    static get classes() { return ["wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "30 feet"; }
    static get components() { return "V, S, M (pieces of eggshell from two different kinds of creatures)"; }
    static get duration() { return "1 hour"; }
    static get html() { return DnD5ESource.getSpellHtml(RarysTelepathicBond, RarysTelepathicBond.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(RarysTelepathicBond, RarysTelepathicBond.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = RarysTelepathicBond.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You forge a telepathic link among up to eight willing creatures of your choice within range, psychically linking each creature to all the others for the duration. Creatures with Intelligence scores of 2 or less aren’t affected by this spell.
        </p>
        <p>
            Until the spell ends, the targets can communicate telepathically through the bond whether or not they have a common language. The communication is possible over any distance, though it can’t extend to other planes of existence.
        </p>
    `;

}
