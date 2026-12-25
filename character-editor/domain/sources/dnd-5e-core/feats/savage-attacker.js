
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class SavageAttacker {

    static get name() { return "savage-attacker"; }
    static get title() { return "Savage Attacker"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(SavageAttacker, SavageAttacker.#content); }

    static checkPrerequisites(character, features) {
        return { prerequisitesMet: true, text: null };
    }

    static getSelections(character, sourcePropertyName) {
        return [];
    }

    static getSelectionOptions(character, sourcePropertyName, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, sourcePropertyName, targetFilters) {

    }

    static applyFeatures(features, character, sourcePropertyName) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(SavageAttacker.name, SavageAttacker.title, SavageAttacker.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = sourcePropertyName;
            feature.sourcePropertyValue = SavageAttacker.name;
            feature.cardSource = `${SavageAttacker.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, sourcePropertyName) {

    }

    static #content = `
        <p>
            Once per turn when you roll damage for a melee weapon attack, you can reroll the weapon's damage dice and use either total.
        </p>
    `;
}
