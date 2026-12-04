
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class ChainLightning {

    static get name() { return "chain-lightning"; }
    static get title() { return "Chain Lightning"; }
    static get level() { return 6; }
    static get school() { return "evocation"; }
    static get isRitual() { return false; }
    static get classes() { return ["sorcerer", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "150 feet"; }
    static get components() { return "V, S, M (a bit of fur; a piece of amber, glass, or a crystal rod; and three silver pins)"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(ChainLightning, ChainLightning.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({
            target: "dc", saveAbility: "dexterity", damageDice: "10d8", damageType: "lightning", notes: ["Half damage on save"]
        });
        tempFeatures.push(character.getSpellCard(ChainLightning, ChainLightning.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = ChainLightning.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You create a bolt of lightning that arcs toward a target of your choice that you can see within range. Three bolts then leap from that target to as many as three other targets, each of which must be within 30 feet of the first target. A target can be a creature or an object and can be targeted by only one of the bolts.
        </p>
        <p>
            A target must make a Dexterity saving throw. The target takes 10d8 lightning damage on a failed save, or half as much on a successful one.
        </p>
        <p>
            At Higher Levels. When you cast this spell using a spell slot of 7th level or higher, one additional bolt leaps from the first target to another target for each slot level above 6th.
        </p>
    `;

}
