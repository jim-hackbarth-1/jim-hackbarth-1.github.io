
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class MassSuggestion {

    static get name() { return "mass-suggestion"; }
    static get title() { return "Mass Suggestion"; }
    static get level() { return 6; }
    static get school() { return "enchantment"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "sorcerer", "warlock", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "60 feet"; }
    static get components() { return "V, M (a snake’s tongue and either a bit of honeycomb or a drop of sweet oil)"; }
    static get duration() { return "24 hours"; }
    static get html() { return DnD5ESource.getSpellHtml(MassSuggestion, MassSuggestion.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const content = `
            <p>
                You suggest a course of activity (limited to a sentence or two) and magically influence up to twelve creatures of your choice that you can see within range and that can hear and understand you.
            </p>
            <p>
                (Additional details under Supplemental Materials.)
            </p>
        `;
        const attackInfo = character.getAttackInfo({ target: "dc", saveAbility: "wisdom" });
        tempFeatures.push(character.getSpellCard(MassSuggestion, content, characterSpellClasses, attackInfo));

        const supplement = character.getSpellCard(MassSuggestion.name, MassSuggestion.#content);
        supplement.name = `spell-supplement-${MassSuggestion.name}`;
        supplement.title = MassSuggestion.title;
        supplement.isSupplement = true;
        tempFeatures.push(supplement);

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = MassSuggestion.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You suggest a course of activity (limited to a sentence or two) and magically influence up to twelve creatures of your choice that you can see within range and that can hear and understand you. Creatures that can’t be charmed are immune to this effect. The suggestion must be worded in such a manner as to make the course of action sound reasonable. Asking the creature to stab itself, throw itself onto a spear, immolate itself, or do some other obviously harmful act automatically negates the effect of the spell.
        </p>
        <p>
            Each target must make a Wisdom saving throw. On a failed save, it pursues the course of action you described to the best of its ability. The suggested course of action can continue for the entire duration. If the suggested activity can be completed in a shorter time, the spell ends when the subject finishes what it was asked to do.
        </p>
        <p>
            You can also specify conditions that will trigger a special activity during the duration. For example, you might suggest that a group of soldiers give all their money to the first beggar they meet. If the condition isn’t met before the spell ends, the activity isn’t performed.
        </p>
        <p>
            If you or any of your companions damage a creature affected by this spell, the spell ends for that creature.
        </p>
        <p>
            At Higher Levels. When you cast this spell using a 7th-level spell slot, the duration is 10 days. When you use an 8th-level spell slot, the duration is 30 days. When you use a 9th-level spell slot, the duration is a year and a day.
        </p>
    `;

}
