
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class AnimalShapes {

    static get name() { return "animal-shapes"; }
    static get title() { return "Animal Shapes"; }
    static get level() { return 8; }
    static get school() { return "transmutation"; }
    static get isRitual() { return false; }
    static get classes() { return ["druid"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "30 feet"; }
    static get components() { return "V, S"; }
    static get duration() { return "Concentration, up to 24 hours"; }
    static get html() { return DnD5ESource.getSpellHtml(AnimalShapes, AnimalShapes.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(AnimalShapes, AnimalShapes.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = AnimalShapes.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            Your magic turns others into beasts. Choose any number of willing creatures that you can see within range. You transform each target into the form of a large or smaller beast with a challenge rating of 4 or lower. On subsequent turns, you can use your actions to transform affected creatures into new forms.
        </p>
        <p>
            The transformation lasts for the duration for each target, or until the target drops to 0 hit points or dies. You can choose a different form for each target. A target’s game statistics are replaced by the statistics of the chosen beast, though the target retains its alignment and Intelligence, Wisdom, and Charisma scores. The target assumes the hit points of its new form, and when it reverts to its normal form, it returns to the number of hit point it had before it transformed. If it reverts as a result of dropping to 0 hit points, any excess damage carries over to its normal form. As long as the excess damage doesn’t reduce the creature’s normal form to 0 hit points, it isn’t knocked unconscious. The creature is limited in the actions it can perform by the nature of its new form, and it can’t speak or cast spells.
        </p>
        <p>
            The target’s gear melds into the new form. The target can’t activate, wield, or otherwise benefit from any of its equipment.
        </p>
    `;

}
