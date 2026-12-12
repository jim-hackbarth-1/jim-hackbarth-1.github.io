
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Geas {

    static get name() { return "geas"; }
    static get title() { return "Geas"; }
    static get level() { return 5; }
    static get school() { return "enchantment"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "cleric", "druid", "paladin", "wizard"]; }
    static get castingTime() { return "1 minute"; }
    static get range() { return "60 feet"; }
    static get components() { return "V"; }
    static get duration() { return "30 days"; }
    static get html() { return DnD5ESource.getSpellHtml(Geas, Geas.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo(
            { target: "dc", saveAbility: "dexterity", damageDice: "5d10", damageType: "psychic" });
        tempFeatures.push(character.getSpellCard(Geas, Geas.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Geas.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You place a magical command on a creature that you can see within range, forcing it to carry out some service or refrain from some action or course of activity as you decide.
        </p>
        <p>
            If the creature can understand you, it must succeed on a Wisdom saving throw or become charmed by you for the duration. While the creature is charmed by you, it takes 5d10 psychic damage each time it acts in a manner directly counter to your instructions, but no more than once each day. A creature that can’t understand you is unaffected by the spell.
        </p>
        <p>
            You can issue any command you choose, short of an activity that would result in certain death. Should you issue a suicidal command, the spell ends. You can end the spell early by using an action to dismiss it. A Remove Curse, Greater Restoration, or Wish spell also ends it.
        </p>
        <p>
            At Higher Levels. When you cast this spell using a spell slot of 7th or 8th level, the duration is 1 year. When you cast this spell using a spell slot of 9th level, the spell lasts until it is ended by one of the spells mentioned above.
        </p>
    `;

}
