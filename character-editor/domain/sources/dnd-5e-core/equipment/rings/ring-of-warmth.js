
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RingOfWarmth {

    static get name() { return "ring-of-warmth"; }
    static get title() { return "Ring of Warmth"; }
    static get category() { return "rings"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RingOfWarmth, RingOfWarmth.#content); }
    static get properties() { return [{ name: "attunement" }]; }
    static get displayProperties() { return ["Uncommon", "Requires attunement"]; }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = RingOfWarmth.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            tempFeatures.push(character.getFeatureCard(RingOfWarmth.name, RingOfWarmth.title, RingOfWarmth.#content));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RingOfWarmth.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #content = `
        <p>
            While wearing this ring, you have resistance to cold damage. In addition, you and everything you wear and carry are unharmed by temperatures as low as -50 degrees Fahrenheit.
        </p>
    `;

}
