
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Harm {

    static get name() { return "harm"; }
    static get title() { return "Harm"; }
    static get level() { return 6; }
    static get school() { return "necromancy"; }
    static get isRitual() { return false; }
    static get classes() { return ["cleric"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "60 feet"; }
    static get components() { return "V, S"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(Harm, Harm.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({
            target: "dc", saveAbility: "constitution", damageDice: "14d6", damageType: "necrotic", notes: ["Half damage on save"]
        });
        tempFeatures.push(character.getSpellCard(Harm, Harm.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Harm.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You unleash a virulent disease on a creature that you can see within range. The target must make a Constitution saving throw. On a failed save, it takes 14d6 necrotic damage, or half as much damage on a successful save. The damage can’t reduce the target’s hit points below 1. If the target fails the saving throw, its hit point maximum is reduced for 1 hour by an amount equal to the necrotic damage it took. Any effect that removes a disease allows a creature’s hit point maximum to return to normal before that time passes.
        </p>
    `;

}
