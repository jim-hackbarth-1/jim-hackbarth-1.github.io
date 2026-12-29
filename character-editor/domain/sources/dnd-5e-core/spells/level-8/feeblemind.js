
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Feeblemind {

    static get name() { return "feeblemind"; }
    static get title() { return "Feeblemind"; }
    static get level() { return 8; }
    static get school() { return "enchantment"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "druid", "warlock", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "150 feet"; }
    static get components() { return "V, S, M (a handful of clay, crystal, glass, or mineral spheres)"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(Feeblemind, Feeblemind.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({ target: "dc", saveAbility: "intelligence" });
        tempFeatures.push(character.getSpellCard(Feeblemind, Feeblemind.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Feeblemind.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You blast the mind of a creature that you can see within range, attempting to shatter its intellect and personality. The target takes 4d6 psychic damage and must make an Intelligence saving throw.
        </p>
        <p>
            On a failed save, the creature’s Intelligence and Charisma scores become 1. The creature can’t cast spells, activate magic items, understand language, or communicate in any intelligible way. The creature can, however, identify its friends, follow them, and even protect them.
        </p>
        <p>
            At the end of every 30 days, the creature can repeat its saving throw against this spell. If it succeeds on its saving throw, the spell ends. The spell can also be ended by Greater Restoration, Heal, or Wish.
        </p>
    `;

}
