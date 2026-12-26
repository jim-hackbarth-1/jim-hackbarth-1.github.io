
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class Sentinel {

    static get name() { return "sentinel"; }
    static get title() { return "Sentinel"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(Sentinel, Sentinel.#content); }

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
        tempFeatures.push(character.getFeatureCard(Sentinel.name, Sentinel.title, Sentinel.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = sourcePropertyName;
            feature.sourcePropertyValue = Sentinel.name;
            feature.cardSource = `${Sentinel.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, sourcePropertyName) {

    }

    static #content = `
        <p>
            You have mastered techniques to take advantage of every drop in any enemy's guard, gaining the following benefits.
            <ul>
                <li>When you hit a creature with an opportunity attack, the creature's speed becomes 0 for the rest of the turn.</li>
                <li>Creatures provoke opportunity attacks from you even if they take the Disengage action before leaving your reach.</li>
                <li>When a creature within 5 feet of you makes an attack against a target other than you (and that target doesn't have this feat), you can use your reaction to make a melee weapon attack against the attacking creature.</li>
            </ul>
        </p>
    `;

}
