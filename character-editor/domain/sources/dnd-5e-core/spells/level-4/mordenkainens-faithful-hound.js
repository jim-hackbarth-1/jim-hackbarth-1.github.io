
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class MordenkainensFaithfulHound {

    static get name() { return "mordenkainens-faithful-hound"; }
    static get title() { return "Mordenkainen's Faithful Hound"; }
    static get level() { return 4; }
    static get school() { return "conjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "30 feet"; }
    static get components() { return "V, S, M (a tiny silver whistle, a piece of bone, and a thread)"; }
    static get duration() { return "8 hours"; }
    static get html() { return DnD5ESource.getSpellHtml(MordenkainensFaithfulHound, MordenkainensFaithfulHound.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo(
            { target: "to-hit", damageDice: "4d8", damageType: "piercing", applyAbilityModifierToDamage: false });
        tempFeatures.push(character.getSpellCard(
            MordenkainensFaithfulHound, MordenkainensFaithfulHound.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = MordenkainensFaithfulHound.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You conjure a phantom watchdog in an unoccupied space that you can see within range, where it remains for the duration, until you dismiss it as an action, or until you move more than 100 feet away from it.
        </p>
        <p>
            The hound is invisible to all creatures except you and can’t be harmed. When a Small or larger creature comes within 30 feet of it without first speaking the password that you specify when you cast this spell, the hound starts barking loudly. The hound sees invisible creatures and can see into the Ethereal Plane. It ignores illusions.
        </p>
        <p>
            At the start of each of your turns, the hound attempts to bite one creature within 5 feet of it that is hostile to you. The hound’s attack bonus is equal to your spellcasting ability modifier + your proficiency bonus. On a hit, it deals 4d8 piercing damage.
        </p>
    `;

}
