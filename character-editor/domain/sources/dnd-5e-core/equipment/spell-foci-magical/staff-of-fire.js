
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class StaffOfFire {

    static get name() { return "staff-of-fire"; }
    static get title() { return "Staff of Fire"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(StaffOfFire, StaffOfFire.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: StaffOfFire.title },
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
        item.properties = StaffOfFire.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const staffOfFire = character.getFeatureCard(StaffOfFire.name, StaffOfFire.title, StaffOfFire.#content);
            staffOfFire.useInfo = { reset: "next-dawn", uses: 10 };
            tempFeatures.push(staffOfFire);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = StaffOfFire.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("burning-hands");
            spells.push("fireball");
            spells.push("wall-of-fire");
        }
    }

    static #content = `
        <p>
            You have resistance to fire damage while you hold this staff.
        </p>
        <p>
            The staff has 10 charges. While holding it, you can use an action to expend 1 or more of its charges to cast one of the following spells from it, using your spell save DC: Burning Hands (1 charge), Fireball (3 charges), or Wall of Fire (4 charges).
        </p>
        <p>
            The staff regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff blackens, crumbles into cinders, and is destroyed.
        </p>
    `;

}
