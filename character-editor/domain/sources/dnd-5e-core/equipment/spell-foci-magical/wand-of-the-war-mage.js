/*
Wand, uncommon (+1), rare (+2), or very rare (+3) (requires attunement by a spellcaster)

While holding this wand, you gain a bonus to spell attack rolls determined by the wand's rarity. In addition, you ignore half cover when making a spell attack.
*/


import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class WandOfTheWarMage {

    static get name() { return "wand-of-the-war-mage"; }
    static get title() { return "Wand of the War Mage"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(WandOfTheWarMage, WandOfTheWarMage.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: WandOfTheWarMage.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" }
        ];
    }

    static get displayProperties() {
        return ["Rarity varies", "Requires attunement by a spellcaster"];
    }

    static getSelections(character, inventoryIndex) {
        const selections = [];
        const item = character.equipment[inventoryIndex];
        selections.push(character.getSelection(item.selections, `bonus`, "Bonus", 1));
        return selections;
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        let options = [];
        const item = character.equipment[inventoryIndex];
        if (selectionName == "bonus") {
            const bonuses = [
                { name: "plus-one-bonus", title: "+1" },
                { name: "plus-two-bonus", title: "+2" },
                { name: "plus-three-bonus", title: "+3" }
            ];
            const selectedValues = item.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(bonuses, selectedValues, [], "Bonus (choose 1) ...");
        }
        return options;
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = [...WandOfTheWarMage.properties];
        let bonusLabel = "";
        const selectedBonuses = item.selections.find(s => s.name == "bonus")?.values ?? [];
        if (selectedBonuses.length > 0 && selectedBonuses[0].value) {
            bonusLabel = selectedBonuses[0].text;
        }
        const arcaneFocusTitle = item.properties.find(p => p.name == "arcane-focus-title")?.value ?? WandOfTheWarMage.title;
        item.properties.push({ name: "title", value: `${bonusLabel} ${arcaneFocusTitle}`.trim() });
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {
        const modifiers = [];
        const item = character.equipment[inventoryIndex];
        if (item.isEquipped) {

            let bonus = 0;
            const selectedBonuses = item.selections.find(s => s.name == "bonus")?.values ?? [];
            if (selectedBonuses.length > 0 && selectedBonuses[0].value) {
                bonus = Number(selectedBonuses[0].text);
            }
            const name = `${WandOfTheWarMage.name}-bonus-${bonus}`;
            const spellClassesSerial = item.properties.find(p => p.name == "spell-classes")?.value ?? "";
            const spellClasses = spellClassesSerial.split(",").map(sc => sc.trim());
            modifiers.push({
                name: `${name}-dc-modifier`,
                target: "dc",
                value: bonus,
                title: WandOfTheWarMage.title,
                conditions: [
                    {
                        name: "spell-class",
                        values: spellClasses
                    }
                ]
            });
            modifiers.push({
                name: `${name}-to-hit-modifier`,
                target: "to-hit",
                value: bonus,
                title: WandOfTheWarMage.title,
                conditions: [
                    {
                        name: "spell-class",
                        values: spellClasses
                    }
                ]
            });
            modifiers.push({
                name: `${name}-damage-modifier`,
                target: "damage",
                value: bonus,
                title: WandOfTheWarMage.title,
                conditions: [
                    {
                        name: "spell-class",
                        values: spellClasses
                    }
                ]
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `equipment-${inventoryIndex}`;
                modifier.sourcePropertyValue = WandOfTheWarMage.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            tempFeatures.push(character.getFeatureCard(WandOfTheWarMage.name, WandOfTheWarMage.title, WandOfTheWarMage.#content));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = WandOfTheWarMage.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #content = `
        <p>
            While holding this wand, you gain a bonus to spell attack rolls determined by the wand's rarity. In addition, you ignore half cover when making a spell attack.
        </p>
    `;

}
