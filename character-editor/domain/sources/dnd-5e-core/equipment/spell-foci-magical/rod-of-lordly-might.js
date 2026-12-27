
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RodOfLordlyMight {

    static get name() { return "rod-of-lordly-might"; }
    static get title() { return "Rod of Lordly Might"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RodOfLordlyMight, RodOfLordlyMight.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: RodOfLordlyMight.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" },
            { name: "weapon-name", value: "mace" },
            { name: "weapon-title", value: RodOfLordlyMight.title },
            { name: "weapon-type", value: "simple-melee" },
            { name: "damage-dice", value: "1d6" },
            { name: "damage-type", value: "bludgeoning" }
        ];
    }

    static get displayProperties() {
        return [
            "Legendary",
            "Requires attunement",
            "Damage: 1d6 bludgeoning",
            "Simple melee weapon"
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
        item.properties = [...RodOfLordlyMight.properties];
        item.properties.push({ name: "title", value: `${RodOfLordlyMight.title}` });
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {
        const modifiers = [];
        const item = character.equipment[inventoryIndex];
        if (item.isEquipped) {
            modifiers.push({
                name: `${RodOfLordlyMight.name}-inventory-index-${inventoryIndex}-to-hit-modifier`,
                target: "to-hit",
                value: 3,
                title: RodOfLordlyMight.title,
                conditions: [
                    {
                        name: "inventory-index",
                        values: [inventoryIndex]
                    }
                ]
            });
            modifiers.push({
                name: `${RodOfLordlyMight.name}-inventory-index-${inventoryIndex}-damage-modifier`,
                target: "damage",
                value: 3,
                title: RodOfLordlyMight.title,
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
                modifier.sourcePropertyValue = RodOfLordlyMight.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const item = character.equipment[inventoryIndex];
            tempFeatures.push(character.getWeaponAttackCard(inventoryIndex, item));

            const supplement = character.getFeatureCard(RodOfLordlyMight.name, RodOfLordlyMight.title, RodOfLordlyMight.#content);
            supplement.isSupplement = true;
            tempFeatures.push(supplement);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RodOfLordlyMight.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #content = `
        <p>
            This rod has a flanged head, and it functions as a magic mace that grants a +3 bonus to attack and damage rolls made with it. The rod has properties associated with six different buttons that are set in a row along the haft.
        </p>
        <p>
            Six Buttons. You can press one of the rod's six buttons as a bonus action. A button's effect lasts until you push a different button or until you push the same button again, which causes the rod to revert to its normal form.
            <ul>
                <li>If you press button 1, the rod becomes a Flame Tongue as a fiery blade sprouts from the end opposite the rod's flanged head (you choose the type of sword).</li>
                <li>If you press button 2, the rod's flanged head folds down and two crescent-shaped blades spring out, transforming the rod into a magic battleaxe that grants a +3 bonus to attack and damage rolls made with it.</li>
                <li>If you press button 3, the rod's flanged head folds down, a spear point springs from the rod's tip, and the rod's handle lengthens into a 6-foot haft, transforming the rod into a magic spear that grants a +3 bonus to attack and damage rolls made with it.</li>
                <li>If you press button 4, the rod transforms into a climbing pole up to 50 feet long, as you specify. In surfaces as hard as granite, a spike at the bottom and three hooks at the top anchor the pole. Horizontal bars 3 inches long fold out from the sides, 1 foot apart, forming a ladder. The pole can bear up to 4,000 pounds. More weight or lack of solid anchoring causes the rod to revert to its normal form.</li>
                <li>If you press button 5, the rod transforms into a handheld battering ram and grants you a +10 bonus to Strength checks made to break through doors, barricades, and other barriers.</li>
                <li>If you press button 6, the rod assumes or remains in its normal form and indicates magnetic north. (Nothing happens if this function of the rod is used in a location that has no magnetic north.) The rod also gives you knowledge of your approximate depth beneath the ground or your height above it.</li>
            </ul>
        </p>
        <p>
            It has three other properties as well, detailed below.
            <ul>
                <li><b>Drain Life.</b> When you hit a creature with a melee attack using the rod, you can force the target to make a DC 17 Constitution saving throw. On a failure, the target rakes an extra 4d6 necrotic damage, and you regain a number of hit points equal to half that necrotic damage. This property can't be used again until the next dawn.</li>
                <li><b>Paralyze.</b> When you hit a creature with a melee attack using the rod, you can force the target to make a DC 17 Strength saving throw. On a failure , the target is paralyzed for 1 minute. The target can repeat the saving throw at the end of each of its turns, ending the effect on a success. This property can't be used again until the next dawn.</li>
                <li><b>Terrify.</b> While holding the rod, you can use an action to force each creature you can see with in 30 feet of you to make a DC 17 Wisdom saving throw. On a failure, a target is frightened of you for 1 minute. A frightened target can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success. This property can't be used again until the next dawn.</li>
            </ul>
        </p>
    `;

}
