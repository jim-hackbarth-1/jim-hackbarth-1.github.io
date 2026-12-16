
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class StaffOfTheAdder {

    static get name() { return "staff-of-the-adder"; }
    static get title() { return "Staff of the Adder"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(StaffOfTheAdder, StaffOfTheAdder.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: StaffOfTheAdder.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" }
        ];
    }

    static get displayProperties() {
        return [
            "Uncommon",
            "Requires attunement by a cleric, druid, or warlock"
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
        item.properties = StaffOfTheAdder.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const attackInfo = character.getAttackInfo(
                { target: "to-hit", damageDice: "1d6", damageType: "piercing", applyAbilityModifier: false, applyAbilityModifierToDamage: false });
            tempFeatures.push(character.getFeatureCard(StaffOfTheAdder.name, StaffOfTheAdder.title, StaffOfTheAdder.#content, null, attackInfo));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = StaffOfTheAdder.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        
    }

    static #content = `
        <p>
            You can use a bonus action to speak this staff's command word and make the head of the staff become that of an animate poisonous snake for 1 minute. By using another bonus action to speak the command word again, you return the staff to its normal inanimate form.
        </p>
        <p>
            You can make a melee attack using the snake head, which has a reach of 5 feet. Your proficiency bonus applies to the attack roll. On a hit, the target takes 1d6 piercing damage and must succeed on a DC 15 Constitution saving throw or take 3d6 poison damage.
        </p>
        <p>
            The snake head can be attacked while it is animate. It has an Armor Class of 15 and 20 hit points. If the head drops to 0 hit points, the staff is destroyed. As long as it's not destroyed, the staff regains all lost hit points when it reverts to its inanimate form.
        </p>
    `;

}
