
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class PlanarBinding {

    static get name() { return "planar-binding"; }
    static get title() { return "Planar Binding"; }
    static get level() { return 5; }
    static get school() { return "abjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "cleric", "druid", "wizard"]; }
    static get castingTime() { return "1 hour"; }
    static get range() { return "60 feet"; }
    static get components() { return "V, S, M (a jewel worth at least 1,000 gp, which the spell consumes)"; }
    static get duration() { return "24 hours"; }
    static get html() { return DnD5ESource.getSpellHtml(PlanarBinding, PlanarBinding.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const content = `
            <p>
                With this spell, you attempt to bind a celestial, an elemental, a fey, or a fiend to your service.
            </p>
            <p>
                (Additional details under Supplemental Materials.)
            </p>
        `;
        const attackInfo = character.getAttackInfo({ target: "dc", saveAbility: "charisma" });
        tempFeatures.push(character.getSpellCard(PlanarBinding, content, characterSpellClasses, attackInfo));

        const supplement = character.getSpellCard(PlanarBinding.name, PlanarBinding.#content);
        supplement.name = `spell-supplement-${PlanarBinding.name}`;
        supplement.title = PlanarBinding.title;
        supplement.isSupplement = true;
        tempFeatures.push(supplement);

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = PlanarBinding.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            With this spell, you attempt to bind a celestial, an elemental, a fey, or a fiend to your service. The creature must be within range for the entire casting of the spell. (Typically, the creature is first summoned into the center of an inverted Magic Circle in order to keep it trapped while this spell is cast.) At the completion of the casting, the target must make a Charisma saving throw. On a failed save, it is bound to serve you for the duration. If the creature was summoned or created by another spell, that spell’s duration is extended to match the duration of this spell.
        </p>
        <p>
            A bound creature must follow your instructions to the best of its ability. You might command the creature to accompany you on an adventure, to guard a location, or to deliver a message. The creature obeys the letter of your instructions, but if the creature is hostile to you, it strives to twist your words to achieve its own objectives. If the creature carries out your instructions completely before the spell ends, it travels to you to report this fact if you are on the same plane of existence. If you are on a different plane of existence, it returns to the place where you bound it and remains there until the spell ends.
        </p>
        <p>
            At Higher Levels. When you cast this spell using a spell slot of a higher level, the duration increases to 10 days with a 6th-level slot, 30 days with a 7th-level slot, 180 days with an 8th-level slot, or 1 year and 1 day with a 9th-level spell slot.
        </p>
    `;

}
