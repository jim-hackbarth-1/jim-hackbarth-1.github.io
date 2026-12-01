
export class Monk {

    static get name() {
        return "monk";
    }

    static get title() {
        return "Monk";
    }

    static get htmlPath() {
        return "dnd-5e-core/classes/monk.html";
    }

    static get hitDieSize() {
        return 8;
    }

    static get startingEquipment() {
        return `
            
        `;
    }

    static get startingGold() {
        return "5d4";
    }

    static getMulticlassEligibility(character) {
        const dexterity = Number(character.getAbilityScore("dexterity"));
        const wisdom = Number(character.getAbilityScore("wisdom"));
        if (dexterity >= 13 && wisdom >= 13) {
            return {
                isEligible: true,
                ineligibilityReason: null
            };
        }
        return {
            isEligible: false,
            ineligibilityReason: "Dexterity and Wisdom >= 13 required"
        };
    }

    static get subClassTitle() {
        return "Monastic Tradition";
    }

    static get subClassLevel() {
        return 3;
    }

    static get abilityScoreImprovementLevels() {
        return [4, 8, 12, 16, 19];
    }

    static getSelections(character, classIndex) {
        return [];
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {

    }

    static applyFeatures(features, character, classIndex) {

    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells) {
        return null;
    }

}
