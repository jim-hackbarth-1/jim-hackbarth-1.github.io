
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class StaffOfHealing {

    static get name() { return "staff-of-healing"; }
    static get title() { return "Staff of Healing"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(StaffOfHealing, StaffOfHealing.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: StaffOfHealing.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" }
        ];
    }

    static get displayProperties() {
        return [
            "Rare",
            "Requires attunement by a bard, cleric, or druid"
        ];
    }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = StaffOfHealing.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const staffOfHealing= character.getFeatureCard(StaffOfHealing.name, StaffOfHealing.title, StaffOfHealing.#content);
            staffOfHealing.useInfo = { reset: "next-dawn", uses: 10 };
            tempFeatures.push(staffOfHealing);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = StaffOfHealing.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("cure-wounds");
            spells.push("lesser-restoration");
            spells.push("mass-cure-wounds");
        }
    }

    static #content = `
        <p>
            The staff has 10 charges. While holding it, you can use an action to expend 1 or more of its charges to cast one of the following spells from it, using your spell save DC and spellcasting ability modifier: Cure Wounds (1 charge per spell level, up to 4th), Lesser Restoration (2 charges), or Mass Cure Wounds (5 charges).
        </p>
        <p>
            The staff regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff vanishes in a flash of light, lost forever.
        </p>
    `;

}
