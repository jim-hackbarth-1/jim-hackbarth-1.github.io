
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class MediumArmorMaster {

    static get name() { return "medium-armor-master"; }
    static get title() { return "Medium Armor Master"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(MediumArmorMaster, MediumArmorMaster.#content); }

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

        modifiers.push({
            name: `${MediumArmorMaster.name}-stealth-modifier`,
            target: "medium-armor-stealth",
            value: true,
            title: MediumArmorMaster.title
        });

        const hasMediumArmor = character.equipment.some(
            e => e.isEquipped && e.properties && e.properties.some(p => p.name == "armor-type" && p.value == "medium-armor"));
        const dexterity = Number(character.getAbilityScore("dexterity"));      
        if (hasMediumArmor && dexterity >= 16) {
            modifiers.push({
                name: `${MediumArmorMaster.name}-ac-modifier`,
                target: "armor-class",
                value: 1,
                title: MediumArmorMaster.title
            });
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
                modifier.sourcePropertyValue = MediumArmorMaster.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex, level) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(MediumArmorMaster.name, MediumArmorMaster.title, MediumArmorMaster.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = MediumArmorMaster.name;
            feature.cardSource = `${MediumArmorMaster.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            You have practiced moving in medium armor to gain the following benefits:
            <ul>
                <li>Wearing medium armor doesn't impose disadvantage on your Dexterity (Stealth) checks.</li>
                <li>When you wear medium armor, you can add 3, rather than 2, to your AC if you have a Dexterity of 16 or higher.</li>
            </ul>
        </p>
    `;

}
