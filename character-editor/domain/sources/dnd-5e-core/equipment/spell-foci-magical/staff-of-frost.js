
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class StaffOfFrost {

    static get name() { return "staff-of-frost"; }
    static get title() { return "Staff of Frost"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(StaffOfFrost, StaffOfFrost.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: StaffOfFrost.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" }
        ];
    }

    static get displayProperties() {
        return [
            "Rare",
            "Requires attunement by a druid, sorcerer, warlock, or wizard"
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
        item.properties = StaffOfFrost.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const staffOfFrost = character.getFeatureCard(StaffOfFrost.name, StaffOfFrost.title, StaffOfFrost.#content);
            staffOfFrost.useInfo = { reset: "next-dawn", uses: 10 };
            tempFeatures.push(staffOfFrost);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = StaffOfFrost.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("cone-of-cold");
            spells.push("fog-cloud");
            spells.push("ice-storm");
            spells.push("wall-of-ice");
        }
    }

    static #content = `
        <p>
            You have resistance to cold damage while you hold this staff.
        </p>
        <p>
            The staff has 10 charges. While holding it, you can use an action to expend 1 or more of its charges to cast one of the following spells from it, using your spell save DC: Cone of Cold (5 charges), Fog Cloud (1 charge), Ice Storm (4 charges), or Wall of Ice (4 charges).
        </p>
        <p>
            The staff regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff turns to water and is destroyed.
        </p>
    `;

}
