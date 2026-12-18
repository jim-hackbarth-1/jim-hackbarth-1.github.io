
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class ConjureCelestial {

    static get name() { return "conjure-celestial"; }
    static get title() { return "Conjure Celestial"; }
    static get level() { return 7; }
    static get school() { return "conjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["cleric"]; }
    static get castingTime() { return "1 minute"; }
    static get range() { return "90 feet"; }
    static get components() { return "V, S"; }
    static get duration() { return "Concentration, up to 1 hour"; }
    static get html() { return DnD5ESource.getSpellHtml(ConjureCelestial, ConjureCelestial.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(ConjureCelestial, ConjureCelestial.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = ConjureCelestial.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You summon a celestial of challenge rating 4 or lower, which appears in an unoccupied space that you can see within range. The celestial disappears when it drops to 0 hit points or when the spell ends.
        </p>
        <p>
            The celestial is friendly to you and your companions for the duration. Roll initiative for the celestial, which has its own turns. It obeys any verbal commands that you issue to it (no action required by you), as long as they don’t violate its alignment. If you don’t issue any commands to the celestial, it defends itself from hostile creatures but otherwise takes no actions. The DM has the celestial’s statistics.
        </p>
        <p>
            At Higher Levels. When you cast this spell using a 9th-level spell slot, you summon a celestial of challenge rating 5 or lower.
        </p>
    `;

}
