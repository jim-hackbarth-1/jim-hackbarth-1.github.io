
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class StaffOfStriking {

    static get name() { return "staff-of-striking"; }
    static get title() { return "Staff of Striking"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(StaffOfStriking, StaffOfStriking.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: StaffOfStriking.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" },
            { name: "weapon-name", value: "quarterstaff" },
            { name: "weapon-title", value: StaffOfStriking.title },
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
            "Very rare",
            "Requires attunement",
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
        item.properties = [...StaffOfStriking.properties];
        item.properties.push({ name: "title", value: `${StaffOfStriking.title}` });
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {
        const modifiers = [];
        const item = character.equipment[inventoryIndex];
        if (item.isEquipped) {
            modifiers.push({
                name: `${StaffOfStriking.name}-inventory-index-${inventoryIndex}-to-hit-modifier`,
                target: "to-hit",
                value: 3,
                title: StaffOfStriking.title,
                conditions: [
                    {
                        name: "inventory-index",
                        values: [inventoryIndex]
                    }
                ]
            });
            modifiers.push({
                name: `${StaffOfStriking.name}-inventory-index-${inventoryIndex}-damage-modifier`,
                target: "damage",
                value: 3,
                title: StaffOfStriking.title,
                conditions: [
                    {
                        name: "inventory-index",
                        values: [inventoryIndex]
                    }
                ]
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `equipment-${inventoryIndex}`;
                modifier.sourcePropertyValue = StaffOfStriking.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const staffOfStriking = character.getFeatureCard(StaffOfStriking.name, StaffOfStriking.title, StaffOfStriking.#content);
            staffOfStriking.useInfo = { reset: "next-dawn", uses: 10 };
            tempFeatures.push(staffOfStriking);

            const item = character.equipment[inventoryIndex];
            tempFeatures.push(character.getWeaponAttackCard(inventoryIndex, item));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = StaffOfStriking.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #content = `
        <p>
            This staff can be wielded as a magic quarterstaff that grants a +3 bonus to attack and damage rolls made with it.
        </p>
        <p>
            The staff has 10 charges. When you hit with a melee attack using it, you can expend up to 3 of its charges. For each charge you expend, the target takes an extra 1d6 force damage. The staff regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff becomes a nonmagical quarterstaff.
        </p>
    `;

}
