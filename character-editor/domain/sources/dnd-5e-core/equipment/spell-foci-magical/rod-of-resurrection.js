
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RodOfResurrection {

    static get name() { return "rod-of-resurrection"; }
    static get title() { return "Rod of Resurrection"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RodOfResurrection, RodOfResurrection.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: RodOfResurrection.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" }
        ];
    }

    static get displayProperties() {
        return ["Legendary", "Requires attunement by a cleric, druid, or paladin"];
    }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = RodOfResurrection.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const rodOfResurrection = character.getFeatureCard(RodOfResurrection.name, RodOfResurrection.title, RodOfResurrection.#content);
            rodOfResurrection.useInfo = { reset: "next-dawn", uses: 5 };
            tempFeatures.push(rodOfResurrection);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RodOfResurrection.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("heal");
            spells.push("resurrection");
        }
    }

    static #content = `
        <p>
            This rod has 5 charges. While you hold it, you can use an action to cast one of the following spells from it: Heal (expends 1 charge) or Resurrection (expends 5 charges).
        </p>
        <p>
            The rod regains 1 expended charge daily at dawn. If the rod is reduced to 0 charges, roll a d20. On a 1, the rod disappears in a burst of radiance.
        </p>
    `;

}
