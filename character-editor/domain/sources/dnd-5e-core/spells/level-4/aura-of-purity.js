
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class AuraOfPurity {

    static get name() { return "aura-of-purity"; }
    static get title() { return "Aura of Purity"; }
    static get level() { return 4; }
    static get school() { return "abjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["paladin"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Self (30-foot radius)"; }
    static get components() { return "V"; }
    static get duration() { return "Concentration, up to 10 minutes"; }
    static get html() { return DnD5ESource.getSpellHtml(AuraOfPurity, AuraOfPurity.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(AuraOfPurity, AuraOfPurity.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = AuraOfPurity.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            Purifying energy radiates from you in an aura with a 30-foot radius. Until the spell ends, the aura moves with you, centered on you. Each non-hostile creature in the aura (including you) can’t become diseased, has resistance to poison damage, and has advantage on saving throws against effects that cause any of the following conditions: blinded, charmed, deafened, frightened, paralyzed, poisoned, and stunned.
        </p>
    `;

}
