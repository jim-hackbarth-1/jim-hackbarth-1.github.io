
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class TavernBrawler {

    static get name() { return "tavern-brawler"; }
    static get title() { return "Tavern Brawler"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(TavernBrawler, TavernBrawler.#content); }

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

    }

    static applySpells(spells, character, sourcePropertyName) {

    }

    static #content = `
        <p>
            [Feat content here]
        </p>
    `;

}
