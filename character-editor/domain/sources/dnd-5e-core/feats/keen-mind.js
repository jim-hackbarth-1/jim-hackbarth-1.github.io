
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class KeenMind {

    static get name() { return "keen-mind"; } 
    static get title() { return "Keen Mind"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(KeenMind, KeenMind.#content); }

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
        const modifiers = [];
        modifiers.push(
        {
            name: `${KeenMind.name}-ability-score-modifier`,
            target: "ability-score:intelligence",
            value: 1,
            title: KeenMind.title,
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
                modifier.sourcePropertyValue = KeenMind.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex, level) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(KeenMind.name, KeenMind.title, KeenMind.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = KeenMind.name;
            feature.cardSource = `${KeenMind.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            You have a mind that can track time, direction, and detail with uncanny precision. You gain the following benefits.
            <ul>
                <li>Increase your Intelligence score by 1, to a maximum of 20.</li>
                <li>You always know which way is north.</li>
                <li>You always know the number of hours left before the next sunrise or sunset.</li>
                <li>You can accurately recall anything you have seen or heard within the past month.</li>
            </ul>
        </p>
    `;

}
