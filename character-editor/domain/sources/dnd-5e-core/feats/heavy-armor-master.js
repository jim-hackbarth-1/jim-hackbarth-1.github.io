
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class HeavyArmorMaster {

    static get name() { return "heavy-armor-master"; }
    static get title() { return "Heavy Armor Master"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(HeavyArmorMaster, HeavyArmorMaster.#content); }

    static checkPrerequisites(character, features) {
        const heavyArmorProficiency = character.modifiers.some(m => m.target == "armor-proficiency" && m.value == "heavy-armor");
        if (heavyArmorProficiency) {
            return { prerequisitesMet: true, text: null };
        }
        return { prerequisitesMet: false, text: "Proficiency with heavy armor required" };
    }

    static getSelections(character, sourcePropertyName) {
        return [];
    }

    static getSelectionOptions(character, sourcePropertyName, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, sourcePropertyName, targetFilters) {
        const modifiers = [];
        const strength = character.getAbilityScore("strength");
        if (strength < 20) {
            modifiers.push({
                name: `${HeavyArmorMaster.name}-ability-score-modifier`,
                target: "ability-score:strength",
                value: 1,
                title: `${HeavyArmorMaster.title} ability score modifier`,
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = sourcePropertyName;
                modifier.sourcePropertyValue = HeavyArmorMaster.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, sourcePropertyName) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(HeavyArmorMaster.name, HeavyArmorMaster.title, HeavyArmorMaster.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = sourcePropertyName;
            feature.sourcePropertyValue = HeavyArmorMaster.name;
            feature.cardSource = `${HeavyArmorMaster.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, sourcePropertyName) {

    }

    static #content = `
        <p>
            You can use your armor to deflect strikes that would kill others. You gain the following benefits:
            <ul>
                <li>Increase your Strength score by 1, to a maximum of 20.</li>
                <li>While you are wearing heavy armor, bludgeoning, piercing, and slashing damage that you take from nonmagical attacks is reduced by 3.</li>
            </ul>
        </p>
    `;

}
