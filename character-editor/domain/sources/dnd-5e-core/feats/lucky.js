
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class Lucky {

    static get name() { return "lucky"; }
    static get title() { return "Lucky"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(Lucky, Lucky.#content); }

    static checkPrerequisites(character, features) {
        return { prerequisitesMet: true, text: null };
    }

    static getSelections(character, classIndex, level) {
        return [];
    }

    static getSelectionOptions(character, classIndex, level, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, classIndex, level, targetFilters) {

    }

    static applyFeatures(features, character, classIndex, level) {
        const tempFeatures = [];
        const lucky = character.getFeatureCard(Lucky.name, Lucky.title, Lucky.#content);
        lucky.useInfo = { reset: "long-rest", uses: 3 };
        tempFeatures.push(lucky);
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = Lucky.name;
            feature.cardSource = `${Lucky.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            You have inexplicable luck that seems to kick in at just the right moment.
        </p>
        <p>
            You have 3 luck points. Whenever you make an attack roll, an ability check, or a saving throw, you can spend one luck point to roll an additional d20. You can choose to spend one of your luck points after you roll the die, but before the outcome is determined. You choose which of the d20s is used for the attack roll, ability check, or saving throw.
        </p>
        <p>
            You can also spend one luck point when an attack roll is made against you. Roll a d20 and then choose whether the attack uses the attacker's roll or yours.
        </p>
        <p>
            If more than one creature spends a luck point to influence the outcome of a roll, the points cancel each other out; no additional dice are rolled.
        </p>
        <p>
            You regain your expended luck points when you finish a long rest.
        </p>
    `;

}
