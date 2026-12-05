
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class PhantasmalKiller {

    static get name() { return "phantasmal-killer"; }
    static get title() { return "Phantasmal Killer"; }
    static get level() { return 4; }
    static get school() { return "illusion"; }
    static get isRitual() { return false; }
    static get classes() { return ["wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "120 feet"; }
    static get components() { return "V, S"; }
    static get duration() { return "Concentration, up to 1 minute"; }
    static get html() { return DnD5ESource.getSpellHtml(PhantasmalKiller, PhantasmalKiller.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo(
            { target: "dc", saveAbility: "wisdom", damageDice: "4d10", damageType: "psychic" });
        tempFeatures.push(character.getSpellCard(PhantasmalKiller, PhantasmalKiller.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = PhantasmalKiller.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You tap into the nightmares of a creature you can see within range and create an illusory manifestation of its deepest fears, visible only to that creature.
        </p>
        <p>
            The target must make a Wisdom saving throw. On a failed save, the target becomes frightened for the duration. At the end of each of the target’s turns before the spell ends, the target must succeed on a Wisdom saving throw or take 4d10 psychic damage. On a successful save, the spell ends.
        </p>
        <p>
            At Higher Levels. When you cast this spell using a spell slot of 5th level or higher, the damage increases by 1d10 for each slot level above 4th.
        </p>
    `;

}
