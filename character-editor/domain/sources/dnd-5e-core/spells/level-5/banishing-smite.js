
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class BanishingSmite {

    static get name() { return "banishing-smite"; }
    static get title() { return "Banishing Smite"; }
    static get level() { return 5; }
    static get school() { return "abjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["paladin"]; }
    static get castingTime() { return "1 bonus action"; }
    static get range() { return "Self (30-foot radius)"; }
    static get components() { return "V"; }
    static get duration() { return "Concentration, up to 1 minutes"; }
    static get html() { return DnD5ESource.getSpellHtml(BanishingSmite, BanishingSmite.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(BanishingSmite, BanishingSmite.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = BanishingSmite.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            The next time you hit a creature with a weapon attack before this spell ends, your weapon crackles with force, and the attack deals an extra 5d10 force damage to the target. Additionally, if this attack reduces the target to 50 hit points of fewer, you banish it. If the target is native to a different plane of existence than the one you’re on, the target disappears, returning to its home plane. If the target is native to the plane you’re on, the creature vanishes into a harmless demiplane. While there, the target is incapacitated. It remains there until the spell ends, at which point the target reappears in the space it left or in the nearest unoccupied space if that space is occupied.
        </p>
    `;

}
