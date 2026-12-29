
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Sunburst {

    static get name() { return "sunburst"; }
    static get title() { return "Sunburst"; }
    static get level() { return 8; }
    static get school() { return "evocation"; }
    static get isRitual() { return false; }
    static get classes() { return ["druid", "sorcerer", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "150 feet"; }
    static get components() { return "V, S, M (fire and a piece of sunstone)"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(Sunburst, Sunburst.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo(
            { target: "dc", saveAbility: "constitution", damageDice: "12d6", damageType: "radiant", notes: ["Half damage on save"] });
        tempFeatures.push(character.getSpellCard(Sunburst, Sunburst.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Sunburst.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            Brilliant sunlight flashes in a 60-foot radius centered on a point you choose within range. Each creature in that light must make a Constitution saving throw. On a failed save, a creature takes 12d6 radiant damage and is blinded for 1 minute. On a successful save, it takes half as much damage and isn’t blinded by this spell. Undead and oozes have disadvantage on this saving throw.
        </p>
        <p>
            A creature blinded by this spell makes another Constitution saving throw at the end of each of its turns. On a successful save, it is no longer blinded.
        </p>
        <p>
            This spell dispels any darkness in its area that was created by a spell.
        </p>
    `;

}
