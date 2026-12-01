
export class Wizard {

    static get name() {
        return "wizard";
    }

    static get title() {
        return "Wizard";
    }

    static get htmlPath() {
        return "dnd-5e-core/classes/wizard.html";
    }

    static get hitDieSize() {
        return 6;
    }

    static get startingEquipment() {
        return `
            
        `;
    }

    static get startingGold() {
        return "4d4 x 10 gp";
    }

    static getMulticlassEligibility(character) {
        const intelligence = Number(character.getAbilityScore("intelligence"));
        if (intelligence >= 13) {
            return {
                isEligible: true,
                ineligibilityReason: null
            };
        }
        return {
            isEligible: false,
            ineligibilityReason: "Intelligence >= 13 required"
        };
    }

    static get subClassTitle() {
        return "Arcane Tradition";
    }

    static get subClassLevel() {
        return 2;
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
