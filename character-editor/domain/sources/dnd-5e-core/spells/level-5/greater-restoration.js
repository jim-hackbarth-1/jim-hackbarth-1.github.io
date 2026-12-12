
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class GreaterRestoration {

    static get name() { return "greater-restoration"; }
    static get title() { return "Greater Restoration"; }
    static get level() { return 5; }
    static get school() { return "abjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "cleric", "druid"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Touch"; }
    static get components() { return "V, S, M (diamond dust worth at least 100 gp, which the spell consumes)"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(GreaterRestoration, GreaterRestoration.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(GreaterRestoration, GreaterRestoration.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = GreaterRestoration.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You imbue a creature you touch with positive energy to undo a debilitating effect. You can reduce the target’s exhaustion level by one, or end one of the following effects on the target:
            <ul>
                <li>One effect that charmed or petrified the target</li>
                <li>One curse, including the target’s attunement to a cursed magic item</li>
                <li>Any reduction to one of the target’s ability scores</li>
                <li>One effect reducing the target’s hit point maximum</li>
            </ul>
        </p>
    `;

}
