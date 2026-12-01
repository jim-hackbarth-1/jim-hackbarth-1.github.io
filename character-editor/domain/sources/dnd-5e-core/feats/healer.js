
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class Healer {

    static get name() { return "healer"; }
    static get title() { return "Healer"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(Healer, Healer.#content); }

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
        tempFeatures.push(character.getFeatureCard(Healer.name, Healer.title, Healer.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = Healer.name;
            feature.cardSource = `${Healer.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            You are an able physician, allowing you to mend wounds quickly and get your allies back in the fight. You gain the following benefits:
            <ul>
                <li>When you use a healer's kit to stabilize a dying creature, that creature also regains 1 hit point.</li>
                <li>As an action you can spend one use of a healer's kit to tend to a creature and restore 1d6 + 4 hit points to it, plus additional hit points equal to the creature's maximum number of Hit Dice. The creature can't regain hit points from this feat again until it finishes a short or long rest.</li>
            </ul>
        </p>
    `;

}
