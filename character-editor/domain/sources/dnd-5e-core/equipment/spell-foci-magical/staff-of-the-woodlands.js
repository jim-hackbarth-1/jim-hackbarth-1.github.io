
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class StaffOfTheWoodlands {

    static get name() { return "staff-of-the-woodlands"; }
    static get title() { return "Staff of the Woodlands"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(StaffOfTheWoodlands, StaffOfTheWoodlands.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: StaffOfTheWoodlands.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" },
            { name: "weapon-name", value: "quarterstaff" },
            { name: "weapon-title", value: StaffOfTheWoodlands.title },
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
            "Requires attunement by a druid",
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
        item.properties = [...StaffOfTheWoodlands.properties];
        item.properties.push({ name: "title", value: `${StaffOfTheWoodlands.title}` });
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {
        const modifiers = [];
        const item = character.equipment[inventoryIndex];
        if (item.isEquipped) {
            modifiers.push({
                name: `${StaffOfTheWoodlands.name}-inventory-index-${inventoryIndex}-to-hit-modifier`,
                target: "to-hit",
                value: 2,
                title: StaffOfTheWoodlands.title,
                conditions: [
                    {
                        name: "inventory-index",
                        values: [inventoryIndex]
                    }
                ]
            });
            modifiers.push({
                name: `${StaffOfTheWoodlands.name}-inventory-index-${inventoryIndex}-damage-modifier`,
                target: "damage",
                value: 2,
                title: StaffOfTheWoodlands.title,
                conditions: [
                    {
                        name: "inventory-index",
                        values: [inventoryIndex]
                    }
                ]
            });
            modifiers.push({
                name: `${StaffOfTheWoodlands.name}-inventory-index-${inventoryIndex}-dc-modifier`,
                target: "dc",
                value: 2,
                title: StaffOfTheWoodlands.title,
                conditions: [
                    {
                        name: "spell-class",
                        values: ["druid"]
                    }
                ]
            });
            modifiers.push({
                name: `${StaffOfTheWoodlands.name}-inventory-index-${inventoryIndex}-to-hit-modifier`,
                target: "to-hit",
                value: 2,
                title: StaffOfTheWoodlands.title,
                conditions: [
                    {
                        name: "spell-class",
                        values: ["druid"]
                    }
                ]
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `equipment-${inventoryIndex}`;
                modifier.sourcePropertyValue = StaffOfTheWoodlands.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const content = `
                <p>
                    This staff can be wielded as a magic quarterstaff that grants a +2 bonus to attack and damage rolls made with it. While holding it, you have a +2 bonus to spell attack rolls.
                </p>
                <p>
                    (Additional details under Supplemental Materials.)
                </p>
            `;
            const staffOfTheWoodlands = character.getFeatureCard(
                StaffOfTheWoodlands.name, StaffOfTheWoodlands.title, content);
            staffOfTheWoodlands.useInfo = { reset: "next-dawn", uses: 10 };
            tempFeatures.push(staffOfTheWoodlands);

            const item = character.equipment[inventoryIndex];
            tempFeatures.push(character.getWeaponAttackCard(inventoryIndex, item));

            const supplement = character.getFeatureCard(
                StaffOfTheWoodlands.name, StaffOfTheWoodlands.title, StaffOfTheWoodlands.#content);
            supplement.isSupplement = true;
            tempFeatures.push(supplement);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = StaffOfTheWoodlands.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("animal-friendship");
            spells.push("awaken");
            spells.push("barkskin");
            spells.push("locate-animals-or-plants");
            spells.push("speak-with-animals");
            spells.push("speak-with-plants");
            spells.push("wall-of-thorns");
            spells.push("pass-without-trace");
        }
    }

    static #content = `
        <p>
            This staff can be wielded as a magic quarterstaff that grants a +2 bonus to attack and damage rolls made with it. While holding it, you have a +2 bonus to spell attack rolls.
        </p>
        <p>
            The staff has 10 charges for the following properties. It regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff loses its properties and becomes a nonmagical quarterstaff.
        </p>
        <p>
            <b>Spells.</b> You can use an action to expend 1 or more of the staff's charges to cast one of the following spells from it, using your spell save DC: Animal Friendship (1 charge), Awaken (5 charges), Barkskin (2 charges), Locate Animals or Plants (2 charges), Speak with Animals (1 charge), Speak with Plants (3 charges), or Wall of Thorns (6 charges).
        </p>
        <p>
            You can also use an action to cast the Pass Without Trace spell from the staff without using any charges.
        </p>
        <p>
            <b>Tree Form.</b> You can use an action to plant one end of the staff in fertile earth and expend 1 charge to transform the staff into a healthy tree. The tree is 60 feet tall and has a 5-foot-diameter trunk, and its branches at the top spread out in a 20-foot radius. The tree appears ordinary but radiates a faint aura of transmutation magic if targeted by detect magic. While touching the tree and using another action to speak its command, word, you return the staff to its normal form. Any creature in the tree falls when it reverts to a staff.
        </p>
    `;

}
