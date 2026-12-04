
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RingOfThreeWishes {

    static get name() { return "ring-of-three-wishes"; }
    static get title() { return "Ring of Three Wishes"; }
    static get category() { return "rings"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RingOfThreeWishes, RingOfThreeWishes.#content); }
    static get properties() { return []; }
    static get displayProperties() { return ["Legendary"]; }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = RingOfThreeWishes.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const ringOfThreeWishes = character.getFeatureCard(
                RingOfThreeWishes.name, RingOfThreeWishes.title, RingOfThreeWishes.#content);
            ringOfThreeWishes.useInfo = { reset: "none", uses: 3 };
            tempFeatures.push(ringOfThreeWishes);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RingOfThreeWishes.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("wish");
        }
    }

    static #content = `
        <p>
            While wearing this ring, you can use an action to expend 1 of its 3 charges to cast the Wish spell from it. The ring becomes nonmagical when you use the last charge.
        </p>
    `;

}
