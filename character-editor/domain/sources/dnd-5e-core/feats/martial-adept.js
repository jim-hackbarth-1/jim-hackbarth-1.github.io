/*
You have martial training that allows you to perform special combat maneuvers. You gain the following benefits:

• You learn two maneuvers of your choice from the Battle Master archetype. If the maneuver requires a saving throw, the DC is equal to 8 + your proficiency bonus + your Strength or Dexterity modifier (your choice).

• You gain 1 superiority die (if you don't already have superiority dice, it is a d6). This die is used to fuel your maneuvers. It is expended when you use it, and is regained when you finish a short or long rest.
*/

import { DnD5ESource } from "../dnd-5e-core-source.js"

export class MartialAdept {

    static get name() { return "martial-adept"; }
    static get title() { return "Martial Adept"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(MartialAdept, MartialAdept.#content); }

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

    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            [Feat content here]
        </p>
    `;

}
