
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class StaffOfTheMagi {

    static get name() { return "staff-of-the-magi"; }
    static get title() { return "Staff of the Magi"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(StaffOfTheMagi, StaffOfTheMagi.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: StaffOfTheMagi.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" },
            { name: "weapon-name", value: "quarterstaff" },
            { name: "weapon-title", value: StaffOfTheMagi.title },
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
            "Legendary",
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
        item.properties = [...StaffOfTheMagi.properties];
        item.properties.push({ name: "title", value: `${StaffOfTheMagi.title}` });
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {
        const modifiers = [];
        const item = character.equipment[inventoryIndex];
        if (item.isEquipped) {
            modifiers.push({
                name: `${StaffOfTheMagi.name}-inventory-index-${inventoryIndex}-to-hit-modifier`,
                target: "to-hit",
                value: 2,
                title: StaffOfTheMagi.title,
                conditions: [
                    {
                        name: "inventory-index",
                        values: [inventoryIndex]
                    }
                ]
            });
            modifiers.push({
                name: `${StaffOfTheMagi.name}-inventory-index-${inventoryIndex}-damage-modifier`,
                target: "damage",
                value: 2,
                title: StaffOfTheMagi.title,
                conditions: [
                    {
                        name: "inventory-index",
                        values: [inventoryIndex]
                    }
                ]
            });
            modifiers.push({
                name: `${StaffOfTheMagi.name}-inventory-index-${inventoryIndex}-dc-modifier`,
                target: "dc",
                value: 2,
                title: StaffOfTheMagi.title,
                conditions: [
                    {
                        name: "spell-class",
                        values: ["sorcerer", "warlock", "wizard"]
                    }
                ]
            });
            modifiers.push({
                name: `${StaffOfTheMagi.name}-inventory-index-${inventoryIndex}-to-hit-modifier`,
                target: "to-hit",
                value: 2,
                title: StaffOfTheMagi.title,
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
                modifier.sourcePropertyValue = StaffOfTheMagi.name;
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
                    This staff can be wielded as a magic quarterstaff that grants a +2 bonus to attack and damage rolls made with it. While holding it, you gain a +2 bonus to spell attack rolls.
                </p>
                <p>
                    (Additional details under Supplemental Materials.)
                </p>
            `;
            const staffOfTheMagi = character.getFeatureCard(StaffOfTheMagi.name, StaffOfTheMagi.title, content);
            staffOfTheMagi.useInfo = { reset: "next-dawn", uses: 50 };
            tempFeatures.push(staffOfTheMagi);

            const item = character.equipment[inventoryIndex];
            tempFeatures.push(character.getWeaponAttackCard(inventoryIndex, item));

            const supplement = character.getFeatureCard(StaffOfTheMagi.name, StaffOfTheMagi.title, StaffOfTheMagi.#content);
            supplement.isSupplement = true;
            tempFeatures.push(supplement);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = StaffOfTheMagi.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("conjure-elemental");
            spells.push("dispel-magic");
            spells.push("fireball");
            spells.push("flaming-sphere");
            spells.push("ice-storm");
            spells.push("invisibility");
            spells.push("knock");
            spells.push("lightning-bolt");
            spells.push("passwall");
            spells.push("plane-shift");
            spells.push("telekinesis");
            spells.push("wall-of-fire");
            spells.push("web");
            spells.push("arcane-lock");
            spells.push("detect-magic");
            spells.push("enlarge-reduce");
            spells.push("light");
            spells.push("mage-hand");
            spells.push("protection-from-evil-and-good");
        }
    }

    static #content = `
        <p>
            This staff can be wielded as a magic quarterstaff that grants a +2 bonus to attack and damage rolls made with it. While holding it, you gain a +2 bonus to spell attack rolls.
        </p>
        <p>
            The staff has 50 charges for the following properties. The staff regains 4d6 + 2 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 20, the staff regains 1d12 + 1 charges.
        </p>
        <p>
            Spell Absorption. While holding the staff, you have advantage on saving throws against spells. In addition, you can use your reaction when another creature casts a spell that targets only you. If you do, the staff absorbs the magic of the spell, canceling its effect and gaining a number of charges equal to the absorbed spell's level. However, if doing so brings the staff's total number of charges above 50, the staff explodes as if you activated its retributive strike (see below).
        </p>
        <p>
            Spells. While holding this staff, you can use an action to expend some of its charges to cast one of the following spells from it, using your spell save DC and spell attack bonus: Conjure Elemental (7 charges), Dispel Magic (3 charges), Fireball (7th-level version, 7 charges), Flaming Sphere (2 charges), Ice Storm (4 charges), Invisibility (2 charges), Knock (2 charges), Lightning Bolt (7th-level version, 7 charges), Passwall (5 charges), Plane Shift (7 charges), Telekinesis (5 charges), Wall of Fire (4 charges), or Web (2 charges).
        </p>
        <p>
            You can also use an action to cast one of the following spells from the staff without using any charges: Arcane Lock, Detect Magic, Enlarge/Reduce, Light, Mage Hand, or Protection from Evil and Good.
        </p>
        <p>
            Retributive Strike. You can use an action to break the staff over your knee or against a solid surface, performing a retributive strike. The staff is destroyed and releases its remaining magic in an explosion that expands to fill a 30-foot-radius sphere centered on it.
        </p>
        <p>
            You have a 50 percent chance to instantly travel to a random plane of existence, avoiding the explosion. If you fail to avoid the effect, you take force damage equal to 16 x the number of charges in the staff. Every other creature in the area must make a DC 17 Dexterity saving throw. On a failed save, a creature takes an amount of damage based on how far away it is from the point of origin, as shown in the following table. On a successful save, a creature takes half as much damage.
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
