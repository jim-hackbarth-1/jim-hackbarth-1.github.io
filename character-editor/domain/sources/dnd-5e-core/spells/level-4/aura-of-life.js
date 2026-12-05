
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class AuraOfLife {

    static get name() { return "aura-of-life"; }
    static get title() { return "Aura of Life"; }
    static get level() { return 4; }
    static get school() { return "abjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["paladin"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Self (30-foot radius)"; }
    static get components() { return "V"; }
    static get duration() { return "Concentration, up to 10 minutes"; }
    static get html() { return DnD5ESource.getSpellHtml(AuraOfLife, AuraOfLife.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(AuraOfLife, AuraOfLife.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = AuraOfLife.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            Life-preserving energy radiates from you in an aura with a 30-foot radius. Until the spell ends, the aura moves with you, centered on you. Each non-hostile creature in the aura (including you) has resistance to necrotic damage, and its hit point maximum can’t be reduced. In addition, a non-hostile, living creature regains 1 hit point when it starts its turn in the aura with 0 hit points.
        </p>
    `;

}
