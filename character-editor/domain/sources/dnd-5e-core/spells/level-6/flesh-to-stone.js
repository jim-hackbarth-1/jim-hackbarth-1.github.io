
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class FleshToStone {

    static get name() { return "flesh-to-stone"; }
    static get title() { return "Flesh to Stone"; }
    static get level() { return 6; }
    static get school() { return "transmutation"; }
    static get isRitual() { return false; }
    static get classes() { return ["warlock", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "60 feet"; }
    static get components() { return "V, S, M (a pinch of lime, water, and earth)"; }
    static get duration() { return "Concentration, up to 1 minute"; }
    static get html() { return DnD5ESource.getSpellHtml(FleshToStone, FleshToStone.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({ target: "dc", saveAbility: "constitution" });
        tempFeatures.push(character.getSpellCard(FleshToStone, FleshToStone.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = FleshToStone.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You attempt to turn one creature that you can see within range into stone. If the target's body is made of flesh, the creature must make a Constitution saving throw. On a failed save, it is restrained as its flesh begins to harden. On a successful save, the creature isn’t affected.
        </p>
        <p>
            A creature restrained by this spell must make another Constitution saving throw at the end of each of its turns. If it successfully saves against this spell three times, the spell ends. If it fails saves three times, it is turned to stone and subjected to the petrified condition for the duration. The successes and failures don’t need to be consecutive; keep track of both until the target collects three of a kind.
        </p>
        <p>
            If the creature is physically broken while petrified, it suffers from similar deformities if it reverts to its original state. If you maintain your concentration on this spell for the entire possible duration, the creature is turned to stone until the effect is removed.
        </p>
    `;

}
