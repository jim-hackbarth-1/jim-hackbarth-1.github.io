
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class InspiringLeader {

    static get name() { return "inspiring-leader"; }
    static get title() { return "Inspiring Leader"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(InspiringLeader, InspiringLeader.#content); }

    static checkPrerequisites(character, features) {
        const charisma = Number(character.getAbilityScore("charisma"));
        if (charisma >= 13) {
            return { prerequisitesMet: true, text: null };
        }
        return { prerequisitesMet: false, text: "Charisma >= 13 required" };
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
        const characterLevel = Number(character.level);
        const charismaModifier = Number(character.getAbilityScoreModifier("charisma"));
        const hitPoints = characterLevel + charismaModifier;
        const content = `
            <p>
                You can spend 10 minutes inspiring your companions, shoring up their resolve to fight. When you do so, choose up to six friendly creatures (which can include yourself) within 30 feet of you who can see or hear you and who can understand you. Each creature can gain ${hitPoints} temporary hit points. A creature can't gain temporary hit points from this feat again until it has finished a short or long rest.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(InspiringLeader.name, InspiringLeader.title, content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = InspiringLeader.name;
            feature.cardSource = `${InspiringLeader.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            You can spend 10 minutes inspiring your companions, shoring up their resolve to fight. When you do so, choose up to six friendly creatures (which can include yourself) within 30 feet of you who can see or hear you and who can understand you. Each creature can gain temporary hit points equal to your level + your Charisma modifier. A creature can't gain temporary hit points from this feat again until it has finished a short or long rest.
        </p>
    `;

}
