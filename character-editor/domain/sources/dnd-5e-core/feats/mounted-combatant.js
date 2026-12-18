/*
You are a dangerous foe to face while mounted. While you are mounted and aren't incapacitated, you gain the following benefits:

You have advantage on melee attack rolls against any unmounted creature that is smaller than your mount.
You can force an attack targeted at your mount to target you instead.
If your mount is subjected to an effect that allows it to make Dexterity saving throw to take only half damage, it instead takes no damage if it succeeds on the saving throw, and only half damage if it fails.
*/

import { DnD5ESource } from "../dnd-5e-core-source.js"

export class MountedCombatant {

    static get name() { return "mounted-combatant"; }
    static get title() { return "Mounted Combatant"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(MountedCombatant, MountedCombatant.#content); }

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
        tempFeatures.push(character.getFeatureCard(MountedCombatant.name, MountedCombatant.title, MountedCombatant.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = MountedCombatant.name;
            feature.cardSource = `${MountedCombatant.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            You are a dangerous foe to face while mounted. While you are mounted and aren't incapacitated, you gain the following benefits:
            <ul>
                <li>You have advantage on melee attack rolls against any unmounted creature that is smaller than your mount.</li>
                <li>You can force an attack targeted at your mount to target you instead.</li>
                <li>If your mount is subjected to an effect that allows it to make Dexterity saving throw to take only half damage, it instead takes no damage if it succeeds on the saving throw, and only half damage if it fails.</li>
            </ul>
        </p>
    `;

}
