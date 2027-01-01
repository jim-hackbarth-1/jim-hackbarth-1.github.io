
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class ShieldMaster {

    static get name() { return "shield-master"; }
    static get title() { return "Shield Master"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(ShieldMaster, ShieldMaster.#content); }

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
        tempFeatures.push(character.getFeatureCard(ShieldMaster.name, ShieldMaster.title, ShieldMaster.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = sourcePropertyName;
            feature.sourcePropertyValue = ShieldMaster.name;
            feature.cardSource = `${ShieldMaster.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, sourcePropertyName) {

    }

    static #content = `
        <p>
            You use shields not just for protection but also for offense. You gain the following benefits while you are wielding a shield:
            <ul>
                <li>If you take the Attack action on your turn, you can use a bonus action to try to shove a creature within 5 feet of you with your shield.</li>
                <li>If you aren't incapacitated, you can add your shield's AC bonus to any Dexterity saving throw you make against a spell or other harmful effect that targets only you.</li>
                <li>If you are subjected to an effect that allows you to make a Dexterity saving throw to take only half damage, you can use your reaction to take no damage if you succeed on the saving throw, interposing your shield between yourself and the source of the effect.</li>
            </ul>
        </p>
    `;

}
