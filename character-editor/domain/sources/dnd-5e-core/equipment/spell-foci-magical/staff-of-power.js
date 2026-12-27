
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class StaffOfPower {

    static get name() { return "staff-of-power"; }
    static get title() { return "Staff of Power"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(StaffOfPower, StaffOfPower.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: StaffOfPower.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" },
            { name: "weapon-name", value: "quarterstaff" },
            { name: "weapon-title", value: StaffOfPower.title },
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
            "Requires attunement by a sorcerer, warlock, or wizard",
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
        item.properties = [...StaffOfPower.properties];
        item.properties.push({ name: "title", value: `${StaffOfPower.title}` });
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {
        const modifiers = [];
        const item = character.equipment[inventoryIndex];
        if (item.isEquipped) {
            modifiers.push({
                name: `${StaffOfPower.name}-inventory-index-${inventoryIndex}-ac-modifier`,
                target: "armor-class",
                value: 2,
                title: StaffOfPower.title
            });
            modifiers.push({
                name: `${StaffOfPower.name}-inventory-index-${inventoryIndex}-to-hit-modifier`,
                target: "to-hit",
                value: 2,
                title: StaffOfPower.title,
                conditions: [
                    {
                        name: "inventory-index",
                        values: [inventoryIndex]
                    }
                ]
            });
            modifiers.push({
                name: `${StaffOfPower.name}-inventory-index-${inventoryIndex}-damage-modifier`,
                target: "damage",
                value: 2,
                title: StaffOfPower.title,
                conditions: [
                    {
                        name: "inventory-index",
                        values: [inventoryIndex]
                    }
                ]
            });
            modifiers.push({
                name: `${StaffOfPower.name}-inventory-index-${inventoryIndex}-dc-modifier`,
                target: "dc",
                value: 2,
                title: StaffOfPower.title,
                conditions: [
                    {
                        name: "spell-class",
                        values: ["sorcerer", "warlock", "wizard"]
                    }
                ]
            });
            modifiers.push({
                name: `${StaffOfPower.name}-inventory-index-${inventoryIndex}-to-hit-modifier`,
                target: "to-hit",
                value: 2,
                title: StaffOfPower.title,
                conditions: [
                    {
                        name: "spell-class",
                        values: ["sorcerer", "warlock", "wizard"]
                    }
                ]
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `equipment-${inventoryIndex}`;
                modifier.sourcePropertyValue = StaffOfPower.name;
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
                    This staff can be wielded as a magic quarterstaff that grants a +2 bonus to attack and damage rolls made with it. While holding it, you gain a +2 bonus to Armor Class, saving throws, and spell attack rolls.
                </p>
                <p>
                    (Additional details under Supplemental Materials.)
                </p>
            `;
            const staffOfPower = character.getFeatureCard(StaffOfPower.name, StaffOfPower.title, content);
            staffOfPower.useInfo = { reset: "next-dawn", uses: 20 };
            tempFeatures.push(staffOfPower);

            const item = character.equipment[inventoryIndex];
            tempFeatures.push(character.getWeaponAttackCard(inventoryIndex, item));

            const supplement = character.getFeatureCard(StaffOfPower.name, StaffOfPower.title, StaffOfPower.#content);
            supplement.isSupplement = true;
            tempFeatures.push(supplement);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = StaffOfPower.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("cone-of-cold");
            spells.push("fireball");
            spells.push("globe-of-invulnerability");
            spells.push("hold-monster");
            spells.push("levitate");
            spells.push("lightning-bolt");
            spells.push("magic-missile");
            spells.push("ray-of-enfeeblement");
            spells.push("wall-of-force");
        }
    }

    static #content = `
        <p>
            This staff can be wielded as a magic quarterstaff that grants a +2 bonus to attack and damage rolls made with it. While holding it, you gain a +2 bonus to Armor Class, saving throws, and spell attack rolls.
        </p>
        <p>
            The staff has 20 charges for the following properties. The staff regains 2d8 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff retains its +2 bonus to attack and damage roll but loses all other properties. On a 20, the staff regain 1d8 + 2 charges.
        </p>
        <p>
            <b>Power Strike.</b> When you hit with a melee attack using the staff, you can expend 1 charge to deal an extra 1d6 force damage to the target.
        </p>
        <p>
            <b>Spells.</b> While holding this staff, you can use an action to expend 1 or more of its charges to cast one of the following spells from it, using your spell save DC and spell attack bonus: Cone of Cold (5 charges), Fireball (5th-level version, 5 charges), Globe of Invulnerability (6 charges), Hold Monster (5 charges), Levitate (2 charges). Lightning Bolt (5th-level version, 5 charges), Magic Missile (1 charge), Ray of Enfeeblement (1 charge), or Wall of Force (5 charges).
        </p>
        <p>
            <b>Retributive Strike.</b> You can use an action to break the staff over your knee or against a solid surface, performing a retributive strike. The staff is destroyed and releases its remaining magic in an explosion that expands to fill a 30-foot-radius sphere centered on it.
        </p>
        <p>
            You have a 50 percent chance to instantly travel to a random plane of existence, avoiding the explosion. If you fail to avoid the effect, you take force damage equal to 16 x the number of charge in the staff. Every other creature in the area must make a DC 17 Dexterity saving throw. On a failed save. a creature takes an amount of damage based on how far away it is from the point of origin, as shown in the following table. On a successful save, a creature takes half as much damage.
        </p>
        <p>
            <table>
                <tr>
                    <th>Distance from Origin</th>
                    <th>Damage</th>
                </tr>
                <tr>
                    <td>10 ft. away or closer</td>
                    <td>8 x the number of charges in the staff</td>
                </tr>
                <tr>
                    <td>11 to 20 ft. away</td>
                    <td>6 x the number of charges in the staff</td>
                </tr>
                <tr>
                    <td>21 to 30 ft. away</td>
                    <td>4 x the number of charges in the staff</td>
                </tr>
            </table>
        </p>
    `;

}
