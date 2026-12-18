
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class MordenkainensSword {

    static get name() { return "mordenkainens-sword"; }
    static get title() { return "Mordenkainen's Sword"; }
    static get level() { return 7; }
    static get school() { return "evocation"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "60 feet"; }
    static get components() { return "V, S, M (a miniature platinum sword with a grip and pommel of copper and zinc, worth 250 gp)"; }
    static get duration() { return "Concentration, up to 1 minute"; }
    static get html() { return DnD5ESource.getSpellHtml(MordenkainensSword, MordenkainensSword.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo(
            { target: "to-hit", damageDice: "3d10", damageType: "force" });
        tempFeatures.push(character.getSpellCard(MordenkainensSword, MordenkainensSword.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = MordenkainensSword.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You create a sword-shaped plane of force that hovers within range. It lasts for the duration.
        </p>
        <p>
            When the sword appears, you make a melee spell attack against a target of your choice within 5 feet of the sword. On a hit. the target takes 3d10 force damage. Until the spell ends, you can use a bonus action on each of your turns to move the sword up to 20 feet to a spot you can see and repeat this attack against the same target or a different one.
        </p>
    `;

}
