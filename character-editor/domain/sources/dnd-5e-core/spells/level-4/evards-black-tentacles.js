
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class EvardsBlackTentacles {

    static get name() { return "evards-black-tentacles"; }
    static get title() { return "Evard's Black Tentacles"; }
    static get level() { return 4; }
    static get school() { return "conjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "90 feet"; }
    static get components() { return "V, S, M (a piece of tentacle from a giant octopus or a giant squid)"; }
    static get duration() { return "Concentration, up to 1 minute"; }
    static get html() { return DnD5ESource.getSpellHtml(EvardsBlackTentacles, EvardsBlackTentacles.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo(
            { target: "dc", saveAbility: "dexterity", damageDice: "3d6", damageType: "bludgeoning" });
        tempFeatures.push(character.getSpellCard(EvardsBlackTentacles, EvardsBlackTentacles.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = EvardsBlackTentacles.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            Squirming, ebony tentacles fill a 20-foot square on ground that you can see within range. For the duration, these tentacles turn the ground in the area into difficult terrain.
        </p>
        <p>
            When a creature enters the affected area for the first time on a turn or starts its turn there, the creature must succeed on a Dexterity saving throw or take 3d6 bludgeoning damage and be restrained by the tentacles until the spell ends. A creature that starts its turn in the area and is already restrained by the tentacles takes 3d6 bludgeoning damage.
        </p>
        <p>
            A creature restrained by the tentacles can use its action to make a Strength or Dexterity check (its choice) against your spell save DC. On a success, it frees itself.
        </p>
    `;

}
