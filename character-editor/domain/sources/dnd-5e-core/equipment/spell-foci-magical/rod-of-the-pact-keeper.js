
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RodOfThePactKeeper {

    static get name() { return "rod-of-the-pact-keeper"; }
    static get title() { return "Rod of the Pact Keeper"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RodOfThePactKeeper, RodOfThePactKeeper.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: RodOfThePactKeeper.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" }
        ];
    }

    static get displayProperties() {
        return ["Rarity varies", "Requires attunement by a warlock"];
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
        item.properties = [...RodOfThePactKeeper.properties];
        let bonusLabel = "";
        const selectedBonuses = item.selections.find(s => s.name == "bonus")?.values ?? [];
        if (selectedBonuses.length > 0 && selectedBonuses[0].value) {
            bonusLabel = selectedBonuses[0].text;
        }
        const arcaneFocusTitle = item.properties.find(p => p.name == "arcane-focus-title")?.value ?? RodOfThePactKeeper.title;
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
            const name = `${RodOfThePactKeeper.name}-bonus-${bonus}`;
            const spellClassesSerial = item.properties.find(p => p.name == "spell-classes")?.value ?? "";
            const spellClasses = spellClassesSerial.split(",").map(sc => sc.trim());
            modifiers.push({
                name: `${name}-dc-modifier`,
                target: "dc",
                value: bonus,
                title: RodOfThePactKeeper.title,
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
                title: RodOfThePactKeeper.title,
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
                title: RodOfThePactKeeper.title,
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
                modifier.sourcePropertyValue = RodOfThePactKeeper.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            tempFeatures.push(character.getFeatureCard(RodOfThePactKeeper.name, RodOfThePactKeeper.title, RodOfThePactKeeper.#content));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RodOfThePactKeeper.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #content = `
        <p>
            While holding this rod, you gain a bonus to spell attack rolls and to the saving throw DCs of your warlock spells. This bonus is determined by the rod's rarity.
        </p>
        <p>
            In addition, you can regain one warlock spell slot as an action while holding the rod. You can't use this property again until you finish a long rest.
        </p>
    `;

}
