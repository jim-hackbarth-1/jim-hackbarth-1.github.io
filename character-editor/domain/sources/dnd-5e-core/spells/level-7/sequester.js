
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Sequester {

    static get name() { return "sequester"; }
    static get title() { return "Sequester"; }
    static get level() { return 7; }
    static get school() { return "transmutation"; }
    static get isRitual() { return false; }
    static get classes() { return ["wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Touch"; }
    static get components() { return "V, S, M (a powder composed of diamond, emerald, ruby, and sapphire dust worth at least 5,000 gp, which the spell consumes)"; }
    static get duration() { return "Until dispelled"; }
    static get html() { return DnD5ESource.getSpellHtml(Sequester, Sequester.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(Sequester, Sequester.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Sequester.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            By means of this spell, a willing creature or an object can be hidden away, safe from detection for the duration. When you cast the spell and touch the target, it becomes invisible and can’t be targeted by divination spells or perceived through scrying sensors created by the divination of spells.
        </p>
        <p>
            If the target is a creature, it falls into a state of suspended animation. Time ceases to flow for it, and it doesn’t grow older.
        </p>
        <p>
            You can set a condition for the spell to end early. The condition can be anything you choose, but it must occur or be visible within 1 mile of the target. Examples include "after 1,000 years" or "when the tarrasque awakes." This spells also ends if the target takes any damage.
        </p>
    `;

}
