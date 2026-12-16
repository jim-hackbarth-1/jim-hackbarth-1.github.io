
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class StaffOfCharming {

    static get name() { return "staff-of-charming"; }
    static get title() { return "Staff of Charming"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(StaffOfCharming, StaffOfCharming.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: StaffOfCharming.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" },
            { name: "weapon-name", value: "quarterstaff" },
            { name: "weapon-title", value: StaffOfCharming.title },
            { name: "weapon-type", value: "simple-melee" },
            { name: "damage-dice", value: "1d6" },
            { name: "versatile-damage-dice", value: "1d8" },
            { name: "damage-type", value: "bludgeoning" },
            { name: "versatile" },
            { name: "polearm" }
        ];
    }

    static get displayProperties() {
        return [
            "Rare",
            "Requires attunement by a bard, cleric, druid, sorcerer, warlock, or wizard",
            "Damage: 1d6 bludgeoning",
            "Simple melee weapon",
            "Properties: Versatile (1d8)"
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
        item.properties = [...StaffOfCharming.properties];
        item.properties.push({ name: "title", value: `${StaffOfCharming.title}` });
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const staffOfCharming = character.getFeatureCard(StaffOfCharming.name, StaffOfCharming.title, StaffOfCharming.#content);
            staffOfCharming.useInfo = { reset: "next-dawn", uses: 10 };
            tempFeatures.push(staffOfCharming);

            const item = character.equipment[inventoryIndex];
            tempFeatures.push(character.getWeaponAttackCard(inventoryIndex, item));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = StaffOfCharming.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("charm-person");
            spells.push("command");
            spells.push("comprehend-languages");
        }
    }

    static #content = `
        <p>
            While holding this staff, you can use an action to expend 1 of its 10 charges to cast Charm Person, Command, or Comprehend Languages from it using your spell save DC. The staff can also be used as a magic quarterstaff.
        </p>
        <p>
            If you are holding the staff and fail a saving throw against an enchantment spell that targets only you , you can turn your failed save into a successful one. You can't use this property of the staff again until the next dawn. If you succeed on a save against an enchantment that targets only you, with or without the staff's intervention, you can use your reaction to expend 1 charge from the staff and turn the spell back on its caster as if you had cast the spell.
        </p>
        <p>
            The staff regains 1d8 + 2 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff becomes a nonmagical quarterstaff.
        </p>
    `;

}
